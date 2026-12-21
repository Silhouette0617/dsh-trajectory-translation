import test from 'node:test'
import assert from 'node:assert/strict'
import { splitReasoningFragments } from '../text-utils.js'

function roundTrip(fragments) {
  return fragments.map(fragment => fragment.text + fragment.suffix).join('')
}

test('plain prose is one fragment', () => {
  const text = 'I need to inspect the parser first.\n\nThen I will patch the boundary.'
  const fragments = splitReasoningFragments(text, 4000)
  assert.equal(roundTrip(fragments), text)
  assert.equal(fragments.length, 2)
  assert.equal(fragments[0].text, 'I need to inspect the parser first.')
  assert.equal(fragments[0].suffix, '\n\n')
})

test('long paragraphs are bounded without losing whitespace', () => {
  const text = `${'alpha beta gamma delta '.repeat(300)}\n\nshort`
  const fragments = splitReasoningFragments(text, 200)
  assert.equal(roundTrip(fragments), text)
  assert.ok(fragments.length > 3)
  for (const fragment of fragments) assert.ok(fragment.text.length <= 200)
})

test('a surrogate pair is not split at the limit', () => {
  const text = `${'a'.repeat(99)}😀${'b'.repeat(30)}`
  const fragments = splitReasoningFragments(text, 100)
  assert.equal(roundTrip(fragments), text)
  for (const fragment of fragments) {
    assert.equal(fragment.text.includes('\uFFFD'), false)
    assert.equal(/[\uD800-\uDBFF]$/.test(fragment.text), false)
  }
})

test('empty text round-trips', () => {
  const fragments = splitReasoningFragments('', 4000)
  assert.deepEqual(fragments, [{ text: '', suffix: '' }])
})
