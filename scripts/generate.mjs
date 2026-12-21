import { mkdir, writeFile } from 'node:fs/promises'
import Ajv2020 from 'ajv/dist/2020.js'
import standaloneCode from 'ajv/dist/standalone/index.js'
import addFormats from 'ajv-formats'
import { compile } from 'json-schema-to-typescript'
import schema from '../schema/sonar-results.schema.json' with { type: 'json' }

// Compile only the checked-in schema. Report data never participates in code generation.
const ajv = new Ajv2020({
  strict: true,
  ownProperties: true,
  inlineRefs: false,
  code: { source: true, lines: true },
})
addFormats(ajv, ['date-time'])
ajv.addSchema(schema)
const validator = standaloneCode(ajv, { matchesSchema: schema.$id })
const types = await compile(schema, 'SonarReport', {
  $refOptions: { resolve: { external: false } },
  ignoreMinAndMaxItems: true,
})
await mkdir('build', { recursive: true })
await writeFile('build/schema.cjs', validator)
await writeFile(
  'build/schema.d.cts',
  types + '\nexport declare function matchesSchema(data: unknown): data is SonarReport\n',
)
