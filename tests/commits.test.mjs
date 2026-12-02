import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const packagePath = new URL('../node_modules/@commitlint/cli/package.json', import.meta.url)
const metadata = JSON.parse(readFileSync(packagePath, 'utf8'))
const cli = fileURLToPath(new URL(metadata.bin.commitlint, packagePath))
function lint(message) {
  return spawnSync(process.execPath, [cli], { cwd: root, input: `${message}\n`, encoding: 'utf8' })
}

test('accepts a scoped Conventional Commit with structured validation notes', () => {
  const result = lint('feat(form): add additional comments\n\nInclude comments in the request review.\n\nValidation:\n- Checked both languages.')
  assert.equal(result.status, 0, result.stdout + result.stderr)
})
test('accepts a concise fix and a documented breaking change', () => {
  assert.equal(lint('fix(seo): normalize canonical links').status, 0)
  assert.equal(lint('feat(api)!: change request format\n\nBREAKING CHANGE: requests use a new format.').status, 0)
})
test('rejects unstructured or unsupported commit subjects', () => {
  assert.notEqual(lint('updated website').status, 0)
  assert.notEqual(lint('feature: add comments').status, 0)
  assert.notEqual(lint(`feat(ui): ${'a'.repeat(110)}`).status, 0)
})
test('requires a blank line between subject and body', () => {
  assert.notEqual(lint('fix(form): retain comments\nMissing blank line.').status, 0)
})
