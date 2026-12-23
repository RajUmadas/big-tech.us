import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { isolated, validate } from '../scripts/release.mjs'

const canary = mkdtempSync(join(tmpdir(), 'isolation-'))
try {
  writeFileSync(join(canary, 'private'), 'dummy')
  process.env.BT_CANARY = 'must not enter build'
  const probe = `
    const fs = require('fs'), assert = require('assert/strict')
    assert.notEqual(process.getuid(),0)
    assert(!process.env.BT_CANARY && !process.env.CLOUDFLARE_API_TOKEN)
    for(const path of [${JSON.stringify(join(canary, 'private'))},'/var/run/docker.sock','/root/.ssh'])
      assert(!fs.existsSync(path))
    assert.throws(()=>fs.writeFileSync('/etc/probe','x'))
    assert.deepEqual(Object.keys(require('os').networkInterfaces()).filter(x=>x!=='lo'),[])
    assert.equal(fs.readFileSync('private','utf8'),'dummy')
    console.log('isolated')
  `
  const archive = execFileSync('tar', ['-cf', '-', 'private'], {
    cwd: canary,
    env: { COPYFILE_DISABLE: '1' },
  })
  assert.equal(isolated(archive, '0'.repeat(40), ['node', '-e', probe]).toString().trim(), 'isolated')
  assert.throws(() => validate({ '../escape': 'AA==' }))
  assert.throws(() => validate({ 'public/.env': 'AA==' }))
  console.log('Isolation and output rejection checks passed')
} finally {
  rmSync(canary, { recursive: true, force: true })
}
