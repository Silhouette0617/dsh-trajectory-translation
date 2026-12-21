import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const host = readFileSync(new URL('../index.js', import.meta.url), 'utf8')
const client = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

test('the manifest accepts rc.4 and future DSH versions instead of a hard pin', () => {
  assert.equal(pkg.name, 'dsh-trajectory-translation')
  assert.equal(pkg.license, 'MIT')
  assert.equal(pkg.repository.url, 'git+https://github.com/Silhouette0617/dsh-trajectory-translation.git')
  assert.equal(pkg.engines.dsh, '>=0.3.0-rc.4')
  assert.equal(pkg.peerDependencies['@deepseek-ai/dsh-typert-protocol'], '>=0.3.0-rc.4')
})

test('translation and summary have separate provider, model and reasoning fields', () => {
  for (const field of ['translationProvider', 'translationModel', 'summaryProvider', 'summaryModel']) {
    assert.match(host, new RegExp(`${field}: z\\.string\\(\\)\\.default\\(''\\)\\.volatile\\(\\)`))
  }
  assert.match(host, /reasoningEffort: z\.string\(\)\.default\('low'\)\.volatile\(\)/)
  assert.match(host, /summaryReasoningEffort: z\.string\(\)\.default\('low'\)\.volatile\(\)/)
  const translate = host.slice(host.indexOf('async translate(request)'), host.indexOf('async summarize(request)'))
  const summarize = host.slice(host.indexOf('async summarize(request)'), host.indexOf('async readCatalog()'))
  assert.match(translate, /this\.resolveRole\('translation', await this\.readCatalog\(\)\)/)
  assert.match(summarize, /this\.resolveRole\('summary', await this\.readCatalog\(\)\)/)
  assert.match(host, /async test\(request\)/)
  assert.match(host, /markRemote\(TrajectoryTranslationController\.prototype, 'test', 'test'\)/)
})

test('the settings page exposes linked model and effort choices plus inline link tests', () => {
  assert.match(client, /translationModelLabel/)
  assert.match(client, /summaryModelLabel/)
  assert.match(client, /translationEffortLabel/)
  assert.match(client, /summaryEffortLabel/)
  assert.match(client, /data-dsh-trajectory-\$\{row\}-model/)
  assert.match(client, /data-dsh-trajectory-\$\{row\}-effort/)
  assert.match(client, /data-dsh-trajectory-\$\{row\}-test/)
  assert.match(client, /linkTest: '链接测试'/)
})

test('a failed Trajectory patch is reported as a visible degraded state', () => {
  assert.match(host, /report\(\{ ok: true, state: 'applied', reason: '' \}\)/)
  assert.match(host, /report\(\{ ok: false, state: 'unsupported', reason \}\)/)
  assert.match(host, /compatibility: \{\s*trajectory: this\.trajectoryPatch/)
  assert.match(client, /data-dsh-trajectory-compatibility/)
  assert.match(client, /trajectoryCompatibilityTitle/)
})
