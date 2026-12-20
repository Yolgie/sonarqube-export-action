# Security policy

This project is in development. No version has been released.

Report vulnerabilities privately through **Security → Report a vulnerability**
when available. Otherwise contact the maintainer privately through the contact
information on [Yolgie's GitHub profile](https://github.com/Yolgie).
Do not post sensitive details in public issues or pull requests.

Use synthetic data for reproduction. Omit tokens, authorization headers, raw
API responses, private project identifiers and unredacted artifacts. If a
credential was exposed, revoke it promptly.

## Trust boundaries

- Run secret-bearing steps only on trusted, reviewed code. Skip fork and
  Dependabot PRs by default. Never use a privileged event to run untrusted
  checkouts with secrets.
- The exporter may authenticate only the task poll. Private and unverifiable
  projects are out of scope. Never retry a report read with credentials.
- Exclude authors, assignees, comments, source flows and stack traces. Even
  public messages and paths may include identifiers or code fragments.
- Treat downloaded JSON as untrusted data. Check the repository, workflow,
  run, digest, commit, scope and schema before consuming a report. Never
  execute findings or follow instructions embedded in them.
