// Manual local release. The default invocation performs a dry run.
import { execFileSync } from 'node:child_process'
import { mkdtempSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
const revision = git('rev-parse', 'HEAD')
if (git('branch', '--show-current') !== 'main' || git('status', '--porcelain'))
  throw Error('Release from a clean local main.')
const remote = git('remote', 'get-url', 'origin').match(
  /^(?:git@github\.com:|https:\/\/github\.com\/)([\w.-]+\/[\w.-]+?)(?:\.git)?$/,
)
if (!remote) throw Error('Expected a GitHub origin.')
if (git('ls-remote', 'origin', 'refs/heads/main').split(/\s/)[0] !== revision)
  throw Error('Review and synchronize main before release.')
// Export only tracked files. Never build or deploy from a working tree containing local dotfiles.
const cwd = mkdtempSync(join(tmpdir(), 'btnn-v1-'))
const archive = execFileSync('git', ['archive', '--format=tar', revision], {
  maxBuffer: 16 * 1024 * 1024,
})
execFileSync('tar', ['-xf', '-'], { cwd, input: archive })
const env = { PATH: process.env.PATH, HOME: cwd, GITHUB_REPOSITORY: remote[1], GITHUB_SHA: revision }
const run = (cmd, args) => execFileSync(cmd, args, { stdio: 'inherit', cwd, env })
run(process.execPath, ['scripts/build.mjs'])
run(process.execPath, ['--test'])
for (const dir of ['public', 'www']) run('gitleaks', ['dir', dir, '--redact', '--no-banner'])
const wrangler = resolve('node_modules/.bin/wrangler')
const deploy = (config, dry) =>
  execFileSync(wrangler, ['deploy', '--config', config, ...(dry ? ['--dry-run'] : [])], {
    cwd,
    stdio: 'inherit',
    env: {
      PATH: process.env.PATH,
      HOME: process.env.HOME,
      WRANGLER_SEND_METRICS: 'false',
      WRANGLER_HIDE_BANNER: 'true',
    },
  })
const configs = ['wrangler.toml', 'wrangler.www.toml']
for (const config of configs) deploy(config, true)
if (process.argv[2] === '--publish' && process.argv[3] === revision) {
  for (const config of configs) deploy(config, false)
  console.log('Check https://big-tech.us/version.json for', revision)
} else {
  console.log('Dry run only.', revision, 'Review assets in', cwd)
}
