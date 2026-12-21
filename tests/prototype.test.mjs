import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { URL } from 'node:url'

function readFixture(scope) {
  const url = new URL(`./fixtures/prototype/${scope}.json`, import.meta.url)
  const report = JSON.parse(readFileSync(url, 'utf8'))
  assert.equal(report.project, 'example_demo')
  assert.equal(report.qualityGate.status, 'OK')
  assert.equal(report.qualityGate.conditions.length, 4)
  assert.deepEqual(report.hotspots, [])
  return report
}

test('main preserves distinct issues and missing coverage', () => {
  const report = readFixture('main')
  assert.equal(report.branch, 'main')
  assert.equal(report.pullRequest, undefined)
  assert.equal(report.issues.length, 6)
  assert.equal(new Set(report.issues.map((issue) => issue.key)).size, 6)
  assert.equal(report.issues.filter((issue) => issue.type === 'BUG').length, 1)
  assert.equal(report.issues.filter((issue) => issue.type === 'CODE_SMELL').length, 5)
  for (const [index, issue] of report.issues.entries()) {
    assert.equal(issue.key, `example-${index + 1}`)
    assert.equal(issue.component, 'example_demo:src/example.rs')
    assert.equal(issue.message, `Example finding ${index + 1}.`)
  }
  assert.deepEqual(Object.fromEntries(report.measures.map((m) => [m.metric, m.value])), {
    bugs: '1',
    duplicated_lines_density: '1.3',
    code_smells: '5',
    vulnerabilities: '0',
    security_hotspots: '0',
  })
})

test('PR preserves zero counts as period values and omits unavailable metrics', () => {
  const report = readFixture('pr')
  assert.equal(report.pullRequest, '7')
  assert.equal(report.branch, undefined)
  assert.deepEqual(report.issues, [])
  assert.deepEqual(report.measures.map((m) => m.metric).sort(), [
    'new_bugs',
    'new_code_smells',
    'new_security_hotspots',
    'new_vulnerabilities',
  ])
  for (const measure of report.measures) {
    assert.equal(measure.value, undefined)
    assert.deepEqual(measure.periods, [{ index: 1, value: '0', bestValue: true }])
  }
})
