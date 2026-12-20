# SonarQube Export Action

Export a public SonarQube Cloud analysis to a GitHub Actions artifact that
repository readers can download without a Sonar credential.

**In development.** This repository documents the v1 design. There is no
released action to install yet.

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

Initial support covers GitHub.com and public SonarQube Cloud EU projects.
This independent project is licensed under the [MIT License](LICENSE).

- [Design and report contract](docs/design.md)
- [Contributing and local checks](CONTRIBUTING.md)
- [Security and reporting](SECURITY.md)
