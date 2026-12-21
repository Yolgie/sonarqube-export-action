# Export contract for v1

The action runs once per scan in the scanner's job. The consumer owns scanner
configuration, checkout history, coverage generation and event guards. The
exporter owns task correlation, collection, validation and publication.
It runs as a bundled TypeScript action on Node 24, with a root `action.yml`
and a committed `dist/index.js`. Target GitHub-hosted Ubuntu first.

## Inputs

| Input | Default | Meaning |
| --- | --- | --- |
| `sonar-token` | Required | Masked scanner credential with Execute Analysis permission |
| `metadata-file` | Discover one file | Workspace-relative scanner metadata path |
| `branch` or `pull-request` | GitHub event | Mutually exclusive scope hints that must agree with the event |
| `timeout-seconds` | 300 | Task polling budget |
| `max-retries` | 2 | Additional attempts per transient request |
| `upload-artifact` | true | Upload the validated file using the Actions artifact toolkit |
| `artifact-name` | `sonar-results` | Use a unique name per invocation in the run |
| `retention-days` | 14 | Subject to repository policy |

Discover `report-task.txt` under `.scannerwork/`, `target/sonar/`,
`build/sonar/` or `.sonarqube/out/.sonar/`. Require a single bounded,
regular file. Reject stale or ambiguous metadata, duplicate keys, symlink
escapes, invalid identifiers and region mismatches. Construct requests on
`https://sonarcloud.io` and reject redirects. Never follow a URL from a scan.

## What the report can prove

| Section | Required evidence | Failure policy |
| --- | --- | --- |
| Task | Poll `/api/ce/task` for the expected REPORT task and project. Require SUCCESS and an analysis ID. | Fail on timeout, mismatch, cancellation or processing error. |
| Gate | Query `/api/qualitygates/project_status` by that analysis ID. | Export OK, WARN, ERROR and NONE as data. Fail if the exact gate cannot be retrieved. |
| Branch | Check the latest analysis ID and any available revision before and after reads. | Fail if they disagree with the task or expected commit, or change during collection. |
| Pull request | Check PR number and head SHA. Prefer the analysis ID. Where unavailable, require a matching head SHA and stable, present analysis time before and after reads. | Record the verification method. Fail if evidence is missing or changes. |
| Legacy hotspots | Require complete results on the verified default branch. | Elsewhere report unavailable until distinct, nonempty scoped results prove isolation. |

Use the PR head SHA as the expected revision. Record any synthetic checkout
SHA separately. Reject unsupported tag or merge contexts. Allow a bounded
indexing delay before collecting. A repeat analysis at the same SHA or a
manual change to an issue can evade these checks. Only the gate is bound
to a specific analysis. Never substitute a scope-level gate measure if the
deprecated gate endpoint disappears.

Use the token only for task polling. Verify public access and perform every
report read anonymously. Request unresolved issues and measures for exactly
one scope. Check page index, returned page size, stable totals, unique keys,
forward progress and final counts. Bound response sizes and execution time.
Retry transient network errors, 429 and 502–504 with bounded backoff and
respect Retry-After. Reject truncated searches, including server result caps.

## JSON and publication

Write one validated `sonar-results.json` in a fresh private runner temp
directory. Version the JSON Schema (2020-12) separately from the action.
Breaking changes in meaning require a new schema major.

| Data | Intended JSON content |
| --- | --- |
| Identity | `schemaVersion`, `project`, `projectUrl`, `taskId`, `analysisId`, `exportedAt` |
| Scope | Exactly one of `branch` or `pullRequest`, expected `commit`, SHA source, observed revision, checkout SHA when available and verification method |
| `qualityGate` | Status, allowlisted conditions and periods |
| `measures` | Original metric keys, scalar and period values, units when known |
| `issues` and `hotspots` | Stable keys, rule or category, status, impacts, legacy type and severity where available, message, component, verified relative path and line when known |
| Section metadata | Availability and totals for each collection. An unavailable section has no known count. An empty successful search has count zero. |

### Interpreting version 1.0.0

The [schema](../schema/sonar-results.schema.json) defines the allowlist.
Timestamps use RFC 3339 with a timezone. The `commit` is the expected GitHub
revision. For PRs, `shaSource` is `github.event.pull_request.head.sha` and
`observedRevision` must match that head even when `checkoutSha` differs.
For branches, `shaSource` is `github.sha` and the observed revision may be
absent when Sonar only exposes the analysis ID.

`verificationMethod` describes the evidence for the current scope.
Use `analysis-id` for direct correlation or `pr-head-and-date` for the
PR fallback, which requires `analysisDate`. The top-level `analysisId`
identifies the exact gate in both cases. The validator can check the recorded
evidence for consistency. The collector must still compare the live markers
before and after reading the scope.

`sections` records a status and row total for each complete collection.
A default-branch report has a hotspot array, possibly empty. All other
scopes use `hotspots: null` with status `unavailable`, reason
`scope-not-verified` and no total. A hotspot metric may still be available
from the scoped measures API. It does not prove that the legacy list is scoped.

The bundled [validator](../src/report.ts) also checks project URL identity,
matching revisions, unique keys, totals and default-branch hotspot semantics.
Readers should select the matching schema version and enable date-time
format checks. Choose a new major for incompatible changes, or a new minor
for compatible optional fields. Strict validation rejects unrecognized fields.

### Metrics and outputs

Preserve coverage, duplication, bug, vulnerability, code smell and hotspot
metrics where returned. Include modern quality counts, ratings and debt.
Map overall `sqale_rating` to `new_maintainability_rating` and `sqale_index`
to `new_technical_debt` in minutes. Preserve missing metrics as missing.
Count unique findings independently of the number of impacts.

Expose `report-path`, `analysis-id`, `quality-gate-status`, `issue-count`,
`hotspot-status`, `hotspot-count` when known and `artifact-id` after upload.
Use fixed labels and safe values in summaries. Local-only mode still writes
the report. Upload failure or a name collision fails the step. Never upload
a partial report after a required read fails.

## Release criteria

- Publish the schema and sanitized examples for main, PR and failed-gate
  reports. Preserve the [prototype shapes](../tests/fixtures/prototype/README.md)
  as comparison data.
- Exercise mock failures, drift, unsafe metadata, duplicate pages, missing
  metrics, more than 500 findings and private project denial offline.
- Verify main and trusted same-repository PR scans on hosted runners.
  Include distinct scopes, a competing scan, a red gate, local-only mode,
  artifact retrieval and digest verification. Exercise the bundle directly.
- Rebuild the bundle reproducibly and publish an immutable SemVer release
  after review. Move the separate major tag only after verification.
  Marketplace publication follows owner approval.
- Migrate consumers separately after release. Compare old and new reports
  from the same scanner task under distinct artifact names before switching.
