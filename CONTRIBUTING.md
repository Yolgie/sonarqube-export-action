# Contributing

Read the [v1 design](docs/design.md) and [security policy](SECURITY.md).
Open a pull request against `main` with the checks you ran and any impact
on existing report readers. Resolve review threads before merging.

## Local checks

Use the Node 24 patch in [the version file](.node-version). The initial
fixture checks use the built-in Node test runner and need no installation,
network access or credentials.

```sh
node --version
node --test tests/prototype.test.mjs
git diff --check
```

For workflow changes, run `actionlint .github/workflows/*.yml`. Pin actions
to full commit SHAs and include the version in a comment. Keep PR checks
read-only and independent of secrets.

The [fixture notes](tests/fixtures/prototype/README.md) explain what the
samples cover and how to sanitize new cases. Keep live scans separate from
offline checks. Changes to a consuming repository belong in a separate PR
after verifying the standalone release.
