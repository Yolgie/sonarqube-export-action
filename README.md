# SonarQube Export Action

Export a public SonarQube Cloud analysis to a GitHub Actions artifact that
repository readers can download without a Sonar credential.

**In development.** The report validator is available for offline use. The
scanner integration and GitHub Action are still in development.

## How it will work

1. Run your existing SonarQube scanner in a trusted GitHub Actions job.
2. Run the exporter in the same workspace with the scan token. The exporter
   uses the token only to wait for the scanner task.
3. Download `sonar-results` from the workflow run. The ZIP will contain one
   `sonar-results.json` with gate conditions, unresolved issues, measures
   and hotspot availability. The planned retention is 14 days.

The gate belongs to the exact analysis. Findings and measures reflect the
current branch or pull request. The exporter will check for changes during
collection and record how it verified the scope. A failed gate still produces
a report. An incomplete required search fails the export.

## Explore the report contract

The [JSON Schema](schema/sonar-results.schema.json) describes report version
`1.0.0`. These examples use synthetic identifiers and findings.

| Example | What to look for |
| --- | --- |
| [Main branch](examples/main.json) | Six issues, scalar measures, missing coverage and a verified empty hotspot list |
| [Pull request](examples/pr.json) | Separate head and checkout SHAs, period values and unavailable legacy hotspots |
| [Failed quality gate](examples/failed-gate.json) | An ERROR condition, coverage below its threshold and one hotspot |

Try the bundled validator from the repository root with Node 24. This works
offline without installing dependencies.

```sh
node --input-type=module -e "
  import { readFileSync } from 'node:fs'
  import { validateReport } from './dist/index.js'
  const report = validateReport(JSON.parse(readFileSync('examples/main.json', 'utf8')))
  console.log(report.qualityGate.status, report.sections.issues.total)
"
```

The example prints `OK 6`. Validation checks structure and internal consistency.
Before using a downloaded report, independently verify its source run, digest,
project, commit and scope.

## Project information

Initial support covers GitHub.com and public SonarQube Cloud EU projects.
This independent project is licensed under the [MIT License](LICENSE).

- [Design and report contract](docs/design.md)
- [Contributing and local checks](CONTRIBUTING.md)
- [Security and reporting](SECURITY.md)
