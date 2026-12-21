import { matchesSchema, type SonarReport } from '../build/schema.cjs'

function checkCollection(keys: string[], total: number): void {
  if (keys.length !== total || new Set(keys).size !== total) {
    throw new Error('Report collection contains duplicate keys or an incorrect total')
  }
}

/** Validate parsed JSON without including untrusted report content in diagnostics. */
export function validateReport(data: unknown): SonarReport {
  if (!matchesSchema(data)) {
    throw new Error('Report does not match the v1 JSON Schema')
  }

  const { project, commit, observedRevision, sections, measures, issues, hotspots } = data
  if (
    data.projectUrl !== `https://sonarcloud.io/project/overview?id=${encodeURIComponent(project)}`
  ) {
    throw new Error('Project URL does not match the project key')
  }
  if (observedRevision !== undefined && observedRevision !== commit) {
    throw new Error('Observed revision does not match the expected commit')
  }

  checkCollection(
    measures.map((m) => m.metric),
    sections.measures.total,
  )
  checkCollection(
    issues.map((issue) => issue.key),
    sections.issues.total,
  )
  if (data.branch === data.defaultBranch) {
    if (hotspots === null || sections.hotspots.status !== 'complete') {
      throw new Error('Default branch requires a complete hotspot search')
    }
    checkCollection(
      hotspots.map((hotspot) => hotspot.key),
      sections.hotspots.total,
    )
  } else if (hotspots !== null) {
    throw new Error('Hotspot scope is unverified outside the default branch')
  }
  return data
}
