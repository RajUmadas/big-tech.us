// Install a reviewed copy under .git/btnn. Never load release tooling from a candidate commit.
import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync, realpathSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'

const base = import.meta.dirname
const repo = 'RajUmadas/big-tech.us'
const image = 'node@sha256:deb5d6677935319519001805859a80efb24b45a7e9e291f574809f3b938eba6f'
const limit = 16 * 1024 * 1024
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim()
const read = (name) => readFileSync(join(base, name), 'utf8').trim()
const run = (cmd, args, options = {}) => {
  try {
    return execFileSync(cmd, args, { stdio: ['pipe', 'pipe', 'pipe'], maxBuffer: limit, ...options })
  } catch (e) {
    // Never echo untrusted output, argv, environment, or a captured token.
    throw Error('Failed: ' + cmd.split('/').pop() + ' (status ' + (e.status ?? e.code) + ')')
  }
}

export function isolated(archive, revision, args) {
  // Anonymous tmpfs only. No daemon socket, checkout, host environment or network.
  return run(
    'docker',
    [
      'run',
      '--rm',
      '-i',
      '--pull=never',
      '--network=none',
      '--read-only',
      '--cap-drop=ALL',
      '--security-opt=no-new-privileges',
      '--pids-limit=96',
      '--memory=384m',
      '--cpus=2',
      '--user=1000:1000',
      '--tmpfs=/work:rw,nosuid,nodev,noexec,size=64m,uid=1000,gid=1000',
      '-w',
      '/work',
      '-e',
      'HOME=/work',
      '-e',
      'TMPDIR=/work',
      '-e',
      'GITHUB_REPOSITORY=' + repo,
      '-e',
      'GITHUB_SHA=' + revision,
      image,
      'sh',
      '-ec',
      'timeout 90 sh -ec \'tar -xf -; exec "$@"\' sh "$@"',
      'sh',
      ...args,
    ],
    { input: archive, timeout: 105000 },
  )
}

const pack = `
const fs = require('fs')
const assets = {}
for (const root of ['public','www']) {
  if (!fs.lstatSync(root).isDirectory()) throw Error(root)
  for (const path of fs.readdirSync(root,{recursive:true})) {
    const name = root+'/'+path
    const st = fs.lstatSync(name)
    if (st.isDirectory()) continue
    if (!st.isFile()) throw Error(name)
    assets[name] = fs.readFileSync(name).toString('base64')
  }
}
process.stdout.write(JSON.stringify(assets))
`

export function validate(data) {
  const names = readFileSync(
    join(base, base.endsWith('/scripts') ? '../security/assets.txt' : 'assets.txt'),
    'utf8',
  )
    .trim()
    .split('\n')
  assert(
    Object.keys(data).sort().join('\n') === names.join('\n') &&
      Object.keys(data).length === names.length,
  )
  return names.map((name) => {
    assert(/^(public|www)\/[a-z0-9_./-]+$/.test(name) && !name.includes('..'))
    assert(Object.hasOwn(data, name) && typeof data[name] === 'string')
    const bytes = Buffer.from(data[name], 'base64')
    assert(bytes.toString('base64') === data[name])
    return [name, bytes]
  })
}

function release() {
  assert.equal(base, realpathSync('.git/btnn'), 'Run only the installed release command')
  assert(!process.env.CI && !process.env.GITHUB_ACTIONS, 'Manual releases only')
  const revision = git('rev-parse', 'HEAD')
  const args = process.argv.slice(2)
  const publish = args.length > 0
  assert.match(revision, /^[a-f0-9]{40}$/)
  if (publish) {
    assert(
      args.length === 3 &&
        args[0] === '--publish' &&
        args[1] === revision &&
        /^[a-f0-9]{64}$/.test(args[2]),
    )
    assert(process.stdin.isTTY, 'Use an interactive terminal')
  }
  assert.equal(git('branch', '--show-current'), 'main')
  assert(!git('status', '--porcelain'), 'Start with a clean checkout')
  assert.equal(
    git('ls-remote', 'https://github.com/' + repo + '.git', 'refs/heads/main').split(/\s/)[0],
    revision,
  )
  const archive = run('git', ['archive', '--format=tar', revision])
  const result = isolated(archive, revision, [
    'sh',
    '-ec',
    'node scripts/build.mjs >&2; node --test >&2; exec node -e "$1"',
    'sh',
    pack,
  ])
  const files = validate(JSON.parse(result.toString()))
  const digest = createHash('sha256')
    .update(JSON.stringify(files.map(([k, b]) => [k, b.toString('base64')])))
    .digest('hex')
  const cwd = mkdtempSync(join(tmpdir(), 'btnn-reviewed-'))
  let retain = false
  try {
    for (const [name, bytes] of files) {
      const path = join(cwd, name)
      mkdirSync(dirname(path), { recursive: true })
      writeFileSync(path, bytes, { flag: 'wx', mode: 0o600 })
    }
    assert.equal(JSON.parse(readFileSync(join(cwd, 'public/version.json'))).revision, revision)
    const env = {
      PATH: '/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin',
      HOME: cwd,
      WRANGLER_SEND_METRICS: 'false',
      CI: 'true',
      NO_COLOR: '1',
    }
    run(
      'gitleaks',
      [
        'dir',
        '--redact',
        '--no-banner',
        '--ignore-gitleaks-allow',
        '--config',
        join(base, 'gitleaks.toml'),
        '.',
      ],
      { cwd, env },
    )
    const wrangler = join(base, 'tools/node_modules/.bin/wrangler')
    const configs = ['wrangler.toml', 'wrangler.www.toml']
    for (const config of configs) {
      // Use only the previously reviewed local configs. Version publishing leaves routes alone.
      writeFileSync(join(cwd, config), read(config).replace(/^routes = .*$/m, ''), { flag: 'wx' })
      run(wrangler, ['versions', 'upload', '--config', config, '--dry-run'], { cwd, env })
    }
    if (!publish) {
      retain = true
      console.log('Review', files.length, 'assets at', cwd, '\nRevision', revision, '\nDigest', digest)
      return
    }
    assert(digest === args[2], 'Output differs from the reviewed preview')
    const account = read('account-id')
    assert(/^[a-f0-9]{32}$/.test(account))
    const token = run('/usr/bin/security', [
      'find-generic-password',
      '-s',
      'big-tech.us.manual',
      '-a',
      'workers-editor',
      '-w',
    ])
      .toString()
      .trim()
    assert(/^[A-Za-z0-9_.-]{30,}$/.test(token), 'Missing dedicated Keychain token')
    const auth = { cwd, env: { ...env, CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token } }
    const versions = configs.map((config) => {
      const out = run(wrangler, ['versions', 'upload', '--config', config], auth).toString()
      const id = out.match(/Worker Version ID:\s*([a-f0-9-]{36})\b/i)?.[1]
      assert(id, 'Cannot identify uploaded version. No traffic change requested.')
      return id
    })
    for (const [i, config] of configs.entries()) {
      run(wrangler, ['versions', 'deploy', versions[i] + '@100%', '--config', config, '--yes'], auth)
      console.log('Deployed', config)
    }
  } finally {
    if (!retain) rmSync(cwd, { recursive: true, force: true })
  }
}
if (import.meta.main) release()
