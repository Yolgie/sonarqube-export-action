# Contributing

Read the [v1 design](docs/design.md) and [security policy](SECURITY.md).
Open a pull request against `main` with the checks you ran and any impact
on existing report readers. Resolve review threads before merging.

## Local checks

Use [the pinned Node 24 version](.node-version) and npm 11.19.1. Install
the reviewed lockfile with lifecycle scripts disabled.

```sh
npm ci --ignore-scripts
npm run check
npm audit --audit-level=moderate
git diff --check
```

After installation, `npm run check` works offline. It runs Prettier, ESLint,
strict TypeScript compilation, Rollup and the Node test suite. Use
`npm run format` to apply formatting or `npm run typecheck` to check types
alone. The original prototype tests also run with
`node --test tests/prototype.test.mjs` without any packages installed.

## Updating the contract

1. Edit [the JSON Schema](schema/sonar-results.schema.json) and update
   [the examples](examples/), tests and design together. Keep the report
   version independent of the action release.
2. Run `npm test` to build and exercise the bundle. The build generates
   TypeScript declarations and an Ajv standalone validator in ignored
   `build/`. Run `npm run generate` to refresh those files for your editor.
3. Review and commit `dist/index.js` with its inputs. It contains the offline
   validator and bundled runtime notices. Avoid hand edits to generated files.
   Linux CI verifies a clean rebuild against the committed directory.

## Workflow changes

For workflow changes, run `actionlint .github/workflows/*.yml`. Pin actions
to full commit SHAs and include the version in a comment. Keep tests
read-only and independent of secrets. Only the CodeQL job
needs permission to write security results.

The [fixture notes](tests/fixtures/prototype/README.md) explain what the
samples cover and how to sanitize new cases. Keep live scans separate from
offline checks. Changes to a consuming repository belong in a separate PR
after verifying the standalone release.
