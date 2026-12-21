/**
 * Split settled reasoning into bounded translation fragments without changing
 * its exact text: concatenating each fragment's text+suffix restores the input.
 */

/** Maximum UTF-16 length accepted by one DeepSeek Flash translation request. */
export const MAX_TEXT_CHARS = 4000

/**
 * Prefer paragraph and whitespace boundaries; never split a UTF-16 surrogate pair.
 * @param {string} text original reasoning text
 * @param {number} maxChars maximum UTF-16 units for one request
 * @returns {{text: string, suffix: string}[]} fragments preserving the complete input
 */
export function splitReasoningFragments(text, maxChars = MAX_TEXT_CHARS) {
  const fragments = []
  const separator = /\r?\n(?:[\t ]*\r?\n)+/g
  let start = 0
  while (true) {
    const match = separator.exec(text)
    let remaining = text.slice(start, match?.index ?? text.length)
    while (remaining.length > maxChars) {
      let cut = maxChars
      if (/[\uD800-\uDBFF]/.test(remaining.charAt(cut - 1))) cut -= 1
      const whitespace = remaining.slice(0, cut).search(/\s+\S*$/)
      if (whitespace > 0) cut = whitespace
      const source = remaining.slice(0, cut)
      remaining = remaining.slice(cut)
      const suffix = remaining.match(/^\s+/)?.[0] ?? ''
      remaining = remaining.slice(suffix.length)
      fragments.push({ text: source, suffix })
    }
    fragments.push({ text: remaining, suffix: match?.[0] ?? '' })
    if (match === null) return fragments
    start = match.index + match[0].length
  }
}
