import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, existsSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { patchTrajectoryClient, TRAJECTORY_MODULE_ID } from '../trajectory-patch.js'

const originalPath = new URL('../../.build/trajectory-client.original.js', import.meta.url)

test('the upstream slot patch is deterministic and leaves valid JavaScript', { skip: !existsSync(originalPath) }, () => {
  const original = readFileSync(originalPath, 'utf8')
  const first = patchTrajectoryClient(original)
  const second = patchTrajectoryClient(original)
  assert.equal(first, second)
  assert.notEqual(first, original)
  assert.ok(first.includes('conversation.trajectory.reasoning.body'))
  assert.ok(first.includes('stateOf(record)===`complete`'))
  assert.ok(first.includes('renderMarkdown:value=>'))
  assert.ok(first.includes('conversation.trajectory.record.summary'))
  assert.ok(first.includes('activeTab===`ai-summary`'))
  assert.ok(first.includes('recordSummaryMaterial'))
  assert.ok(first.includes('{id:`ai-summary`,labelKey:`tab.aiSummary`}'))
  assert.equal((first.match(/"tab\.aiSummary":/g) ?? []).length, 8)
  assert.ok(first.includes(TRAJECTORY_MODULE_ID))
  const dir = mkdtempSync(join(tmpdir(), 'dsh-trajectory-patch-test-'))
  try {
    const file = join(dir, 'client.js')
    writeFileSync(file, first, 'utf8')
    const check = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' })
    assert.equal(check.status, 0, check.stderr)
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
  assert.throws(() => patchTrajectoryClient(first))
})

test('the patch rejects another Trajectory bundle instead of guessing', () => {
  assert.throws(() => patchTrajectoryClient('totally different client code'), /expected 0\.3\.0-rc\.4/)
})
