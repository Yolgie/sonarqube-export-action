# Prototype comparison data

These files preserve the earlier Python export format. They predate the v1
schema and serve as inputs for compatibility tests.

| Fixture | Source run | Expected observations |
| --- | --- | --- |
| [main.json](main.json) | [Merge run 48](https://github.com/Yolgie/libation-webviewer/actions/runs/50414438984) | One bug, five code smells, scalar measures, no coverage |
| [pr.json](pr.json) | [PR run 46](https://github.com/Yolgie/libation-webviewer/actions/runs/50410279716) | Empty findings, four new-code counts in periods, no coverage or duplication |

Both downloads passed SHA-256 verification against GitHub's artifact metadata.
Project and analysis identifiers, commits, PR number, dates, issue keys,
locations and messages are synthetic. Rule IDs, gate conditions, impacts and
metric values retain the original behavior. An empty hotspot list in the PR
sample does not establish that the API respects PR scope.

For future fixtures, check the source run, SHA, scope and ZIP digest, read
only the expected JSON member, and rebuild the sample using safe fields.
Review every value before committing. Never commit the archive.
