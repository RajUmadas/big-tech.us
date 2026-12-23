// Manual local release. The default invocation performs a dry run.
import { execFileSync } from 'node:child_process'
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
const env = {
  ...process.env,
  GITHUB_REPOSITORY: remote[1],
  GITHUB_SHA: revision,
  WRANGLER_SEND_METRICS: 'false',
}
const run = (cmd, args) => execFileSync(cmd, args, { stdio: 'inherit', env })
run(process.execPath, ['scripts/build.mjs'])
run(process.execPath, ['--test'])
run('./node_modules/.bin/wrangler', ['deploy', '--dry-run'])
if (process.argv[2] === '--publish' && process.argv[3] === revision) {
  run('./node_modules/.bin/wrangler', ['deploy'])
  console.log('Check https://big-tech.us/version.json for', revision)
} else {
  console.log('Dry run only. Reviewed revision', revision)
}
