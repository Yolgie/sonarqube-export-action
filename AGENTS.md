# Repository instructions

- Work in this action repository. Treat sibling consumers, including
  libation-webviewer and boudicca.events, as read-only during standalone work.
- Read [the design](docs/design.md) before changing scope or report semantics.
  Keep task authentication separate from anonymous public report reads.
- Keep secrets, live reports and unfiltered API data out of code, logs and
  fixtures. Use sanitized offline data. Live scans belong in trusted jobs.
- Follow [the contribution checks](CONTRIBUTING.md). Pin external actions to
  full commit SHAs with readable version comments. Keep workflow permissions
  minimal and disable persisted checkout credentials.
- Keep generated action bundles reproducible. Commit the bundle with source
  changes once packaging is introduced. Use PRs for changes to main.
