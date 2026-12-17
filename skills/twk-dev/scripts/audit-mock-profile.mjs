// Compare an official mock profile with the raw success types. Never execute or emit the fixture.
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const types = fileURLToPath(new URL("../assets/types/", import.meta.url))
const normalize = path => "/" + path.replace(/^\/+/, "")

function audit(ts, profile) {
  const contracts = new Map()
  function register(node, expression, method) {
    for (const tag of ts.getJSDocTags(node)) {
      if (tag.tagName.text !== "endpoint") continue
      const path = normalize(tag.comment.trim())
      if (contracts.has(path)) throw Error("Duplicate endpoint annotation: " + path)
      contracts.set(path, { expression, method })
    }
  }
  for (const name of ["twk.d.ts", "data.ts"]) {
    const file = join(types, name)
    const source = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true)
    for (const node of source.statements.filter(ts.isInterfaceDeclaration)) {
      const owner = node.name.text
      if (owner === "MockDependents") register(node, "MockDependents", null)
      if (owner !== "TwkHelper" && owner !== "TwkV2") continue
      for (const member of node.members.filter(ts.isMethodSignature)) {
        const key = member.name.text
        const method = (owner === "TwkV2" ? "TWK.V2." : "TWK.") + key
        register(member, 'Payload<' + owner + '["' + key + '"]>', method)
      }
    }
  }
  const rows = profile?.mock_endpoints
  if (!Array.isArray(rows) || !contracts.size) throw Error("Missing mock_endpoints or endpoint annotations")
  const issues = []
  const lines = [
    'import type { TwkHelper, TwkV2 } from "./twk"',
    'import type { MockDependents } from "./data"',
    'type Payload<F extends (...args: never[]) => unknown> = Extract<Awaited<ReturnType<F>>, {success: true}> extends {result: infer T} ? T : never'
  ]
  const paths = new Map()
  const seen = new Set()
  rows.forEach((row, index) => {
    if (typeof row?.path !== "string" || !Object.hasOwn(row, "return"))
      throw Error("Invalid endpoint at index " + index)
    const path = normalize(row.path)
    const contract = contracts.get(path)
    if (!contract) return issues.push("Unmapped endpoint at index " + index)
    if (seen.has(path)) issues.push("Duplicate endpoint: " + path)
    seen.add(path)
    paths.set(lines.length, path)
    // A fresh object literal also detects unexpected properties in nested records.
    lines.push("const sample" + index + ": " + contract.expression + " = " +
      JSON.stringify(row.return).replaceAll("\u2028", "\\u2028").replaceAll("\u2029", "\\u2029"))
  })
  for (const path of contracts.keys()) if (!seen.has(path)) issues.push("Missing: " + path)

  const options = {
    strict: true, noEmit: true, types: [], target: ts.ScriptTarget.ES2020,
    module: ts.ModuleKind.CommonJS, moduleResolution: ts.ModuleResolutionKind.NodeJs
  }
  const virtual = join(types, "__mock_profile_check.ts")
  const host = ts.createCompilerHost(options)
  const read = host.readFile
  host.readFile = file => resolve(file) === virtual ? lines.join("\n") : read(file)
  const program = ts.createProgram([virtual], options, host)
  for (const diagnostic of ts.getPreEmitDiagnostics(program)) {
    const line = diagnostic.file?.getLineAndCharacterOfPosition(diagnostic.start ?? 0).line
    const location = diagnostic.file && resolve(diagnostic.file.fileName) === virtual && paths.get(line)
    issues.push((location || "Type declarations") + ": TS" + diagnostic.code)
  }
  const fixtureOnly = [...seen].filter(path => !contracts.get(path).method)
  return { endpoints: rows.length, mappedMethods: seen.size - fixtureOnly.length, fixtureOnly, issues }
}

try {
  if (process.argv.length !== 3) throw Error("Usage: node audit-mock-profile.mjs profile.json")
  const ts = createRequire(resolve("package.json"))("typescript")
  const raw = readFileSync(process.argv[2], "utf8").replace(/^\uFEFF/, "")
  const report = audit(ts, JSON.parse(raw))
  console.log(JSON.stringify(report, null, 2))
  process.exitCode = report.issues.length ? 1 : 0
} catch (error) {
  console.error(error instanceof SyntaxError ? "Invalid profile JSON" :
    error.code === "MODULE_NOT_FOUND" ? "Run from a project with TypeScript installed." : error.message)
  process.exitCode = 2
}
