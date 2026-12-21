import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { URL } from 'node:url'
import { validateReport } from '../dist/index.js'

function example(name = 'main') {
  return JSON.parse(readFileSync(new URL(`../examples/${name}.json`, import.meta.url), 'utf8'))
}

for (const name of ['main', 'pr', 'failed-gate']) {
  test(`validates the ${name} example without changing it`, () => {
    const data = example(name)
    assert.deepEqual(validateReport(data), example(name))
  })
}

test('PR head and checkout can differ, and the gate is independent of scope verification', () => {
  const report = example('pr')
  assert.notEqual(report.commit, report.checkoutSha)
  assert.equal(report.hotspots, null)
  assert.deepEqual(report.issues, [])
  report.verificationMethod = 'analysis-id'
  delete report.analysisDate
  validateReport(report)
})

test('permits missing branch revision and unavailable hotspots on a secondary branch', () => {
  const report = example()
  report.branch = 'feature/coverage'
  delete report.observedRevision
  assert.throws(() => validateReport(report), /Hotspot scope/)
  report.hotspots = null
  report.sections.hotspots = example('pr').sections.hotspots
  validateReport(report)
})

test('accepts a failed gate, WARN, and NONE without gate enforcement', () => {
  const report = example('failed-gate')
  assert.equal(validateReport(report).qualityGate.status, 'ERROR')
  for (const status of ['WARN', 'NONE']) {
    report.qualityGate = { status, conditions: [] }
    assert.equal(validateReport(report).qualityGate.status, status)
  }
})

test('retains both scalar and period values and counts issues independently of impacts', () => {
  const report = example()
  report.measures[0].periods = [{ index: 1, value: '0' }]
  report.issues[0].impacts.push({ softwareQuality: 'SECURITY', severity: 'HIGH' })
  delete report.issues[0].severity
  delete report.issues[0].type
  assert.equal(validateReport(report).sections.issues.total, 6)
})

const invalid = [
  ['unsupported schema', { schemaVersion: '2.0.0' }],
  ['missing task ID', { taskId: '' }],
  ['malformed SHA', { commit: 'abc' }],
  ['unrecognized verification', { verificationMethod: 'unknown' }],
  ['PR fallback on branch', { verificationMethod: 'pr-head-and-date' }],
  ['ambiguous scope', { pullRequest: '7' }],
  ['absent scope', { branch: undefined }],
  ['credential field', { token: 'redacted' }],
  ['wrong gate shape', { qualityGate: { status: 'PASSED', conditions: [] } }],
  ['invalid calendar date', { exportedAt: '2026-02-31T12:00:00Z' }],
  [
    'unexpected host',
    { projectUrl: 'https://sonarcloud.io.example.org/project/overview?id=example_demo' },
  ],
  ['project URL mismatch', { projectUrl: 'https://sonarcloud.io/project/overview?id=other' }],
  ['observed revision mismatch', { observedRevision: 'd'.repeat(40) }],
  [
    'unavailable default branch hotspots',
    {
      hotspots: null,
      sections: example('pr').sections,
      issues: [],
      measures: example('pr').measures,
    },
  ],
  ['null hotspots with complete metadata', { hotspots: null }],
  ['truncated findings', { issues: [] }],
]

for (const [name, overrides] of invalid) {
  test(`rejects ${name}`, () => {
    const data = JSON.parse(JSON.stringify({ ...example(), ...overrides }))
    assert.throws(() => validateReport(data))
  })
}

test('requires a matching head and analysis timestamp for PR fallback', () => {
  for (const key of ['analysisDate', 'observedRevision', 'analysisId', 'pullRequest']) {
    const data = example('pr')
    delete data[key]
    assert.throws(() => validateReport(data), /Schema/)
  }
  const data = example('pr')
  data.observedRevision = data.checkoutSha
  assert.throws(() => validateReport(data), /revision/)
})

test('unverified hotspots cannot be represented as zero or as a scoped PR list', () => {
  const data = example('pr')
  data.sections.hotspots.total = 0
  assert.throws(() => validateReport(data), /Schema/)
  data.sections.hotspots = { status: 'complete', total: 0 }
  data.hotspots = []
  assert.throws(() => validateReport(data), /Schema/)
})

test('rejects repeated collection keys even with a matching row count', () => {
  for (const key of ['issues', 'measures', 'hotspots']) {
    const data = example(key === 'hotspots' ? 'failed-gate' : 'main')
    data[key].push({ ...data[key][0] })
    data.sections[key].total++
    assert.throws(() => validateReport(data), /duplicate keys/)
  }
})

test('rejects missing measure values, empty periods and non-string values', () => {
  for (const invalid of [{}, { periods: [] }, { value: 0 }, { periods: [{ index: 1 }] }]) {
    const data = example()
    data.measures[0] = { metric: 'bugs', ...invalid }
    assert.throws(() => validateReport(data), /Schema/)
  }
})

test('rejects sensitive fields and unsafe finding locations', () => {
  for (const field of [
    { author: 'user' },
    { assignee: 'user' },
    { flows: [] },
    { comments: [] },
    { line: 0 },
    { url: 'https://example.com/issues' },
    ...['../file', 'src/../file', '/etc/passwd', 'C:/file', 'src\\file', 'src//file'].map(
      (filePath) => ({ filePath }),
    ),
  ]) {
    const data = example()
    Object.assign(data.issues[0], field)
    assert.throws(() => validateReport(data), /Schema/)
  }
})

test('keeps hostile text as data without echoing it in errors', () => {
  const data = example()
  const message = '::warning::untrusted\n`echo injected`'
  data.issues[0].message = message
  assert.equal(validateReport(data).issues[0].message, message)
  data.issues[0].message = message.repeat(1000)
  assert.throws(() => validateReport(data), { message: 'Report does not match the v1 JSON Schema' })
})
