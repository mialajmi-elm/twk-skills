// Compare object-literal TWK helpers with Window.TWK declarations without executing either input.
import { createRequire } from "node:module"
import { readFileSync } from "node:fs"
import { resolve } from "node:path"

function audit(helper, declaration, selected) {
  const require = createRequire(resolve("package.json"))
  const ts = require("typescript")
  const js = ts.createSourceFile(helper, readFileSync(helper, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.JS)
  const program = ts.createProgram([resolve(declaration)], {
    strict: true, noEmit: true, types: [], target: ts.ScriptTarget.ES2020,
    moduleResolution: ts.ModuleResolutionKind.NodeJs
  })
  const file = program.getSourceFile(resolve(declaration))
  if (!file) throw Error("Declaration file not found")
  const errors = [...js.parseDiagnostics, ...program.getSyntacticDiagnostics(file),
    ...program.getSemanticDiagnostics(file)]
  if (errors.length) throw Error(ts.flattenDiagnosticMessageText(errors[0].messageText, " "))
  const checker = program.getTypeChecker()
  const runtime = new Map()
  const declared = new Map()
  const issues = []
  const nameOf = node => node && (ts.isIdentifier(node) || ts.isStringLiteral(node)) ? node.text : undefined
  const isFn = node => ts.isFunctionExpression(node) || ts.isArrowFunction(node) || ts.isMethodDeclaration(node)

  function collect(path, value) {
    if (isFn(value)) {
      runtime.set(path, value)
    } else if (ts.isObjectLiteralExpression(value)) {
      for (const prop of value.properties) {
        const key = nameOf(prop.name)
        if (!key || ts.isShorthandPropertyAssignment(prop)) throw Error("Unsupported computed or indirect helper member")
        const child = ts.isMethodDeclaration(prop) ? prop : prop.initializer
        if (!child) throw Error("Unsupported helper property " + key)
        if (isFn(child) || key === "V2") collect(path + "." + key, child)
        else if (!ts.isLiteralExpression(child)) throw Error("Review indirect member " + key + " manually")
      }
    } else throw Error("Expected an object literal or function at " + path)
  }

  for (const statement of js.statements) {
    if (ts.isExpressionStatement(statement)) {
      const expr = statement.expression
      if (!ts.isBinaryExpression(expr) || expr.operatorToken.kind !== ts.SyntaxKind.EqualsToken) continue
      const path = expr.left.getText(js).replace(/^(window|globalThis)\./, "")
      if (/^TWK(\.|$)/.test(path)) collect(path, expr.right)
    } else if (ts.isVariableStatement(statement)) {
      for (const item of statement.declarationList.declarations) {
        if (item.name.getText(js) === "TWK" && item.initializer) collect("TWK", item.initializer)
      }
    }
  }

  function members(type, prefix) {
    for (const prop of type.getNonNullableType().getProperties()) {
      const path = prefix + "." + prop.name
      const member = checker.getTypeOfSymbolAtLocation(prop, file).getNonNullableType()
      if (path === "TWK.V2") members(member, path)
      else if (member.getCallSignatures().length) declared.set(path, member.getCallSignatures())
      else if (member.flags & ts.TypeFlags.Any) declared.set(path, [])
    }
  }
  function visit(node) {
    if (ts.isInterfaceDeclaration(node) && node.name.text === "Window") {
      for (const prop of node.members) {
        if (nameOf(prop.name) === "TWK" && prop.type) members(checker.getTypeFromTypeNode(prop.type), "TWK")
      }
    }
    ts.forEachChild(node, visit)
  }
  visit(file)
  if (!runtime.size || !declared.size) throw Error("Cannot resolve helper methods or Window.TWK. Review manually.")

  const paths = selected.length ? new Set(selected) : new Set([...runtime.keys(), ...declared.keys()])
  for (const path of [...paths].sort()) {
    const fn = runtime.get(path)
    const signatures = declared.get(path)
    if (!fn) issues.push(path + ": missing runtime method")
    if (!signatures) issues.push(path + ": missing declaration")
    if (signatures?.length === 0) issues.push(path + ": untyped member")
    if (!fn || !signatures?.length) continue
    if (!signatures.some(sig => sig.parameters.length === fn.parameters.length))
      issues.push(path + ": parameter count differs (helper " + fn.parameters.length + ")")
    for (const sig of signatures) {
      const result = sig.getReturnType()
      const payload = checker.getPromisedTypeOfPromise(result) ?? result
      const resultField = payload.getProperty("result")
      const untypedResult = resultField && (checker.getTypeOfSymbolAtLocation(resultField, file).flags & ts.TypeFlags.Any)
      if (untypedResult || (payload.flags & (ts.TypeFlags.Any | ts.TypeFlags.Unknown)))
        issues.push(path + ": untyped response")
      sig.parameters.forEach((param, i) => {
        const t = checker.getTypeOfSymbolAtLocation(param, file)
        if (t.flags & ts.TypeFlags.Any) issues.push(path + ": any parameter " + param.name)
        if (path === "TWK.setPaymentConfiguration" && i < 2 && fn.parameters.length === 4 &&
            fn.body?.getText(js).includes("Array.isArray(" + fn.parameters[i].name.getText(js) + ")") &&
            !checker.isArrayType(t.getNonNullableType()))
          issues.push(path + ": expected an array for " + param.name)
      })
    }
  }
  return { runtime: runtime.size, declared: declared.size, checked: paths.size, issues: [...new Set(issues)] }
}

try {
  const [helper, declaration, ...methods] = process.argv.slice(2)
  if (!declaration) throw Error("Usage: node audit-helper-types.mjs helper.js types.d.ts [TWK.method ...]")
  const report = audit(helper, declaration, methods)
  console.log(JSON.stringify(report, null, 2))
  process.exitCode = report.issues.length ? 1 : 0
} catch (error) {
  console.error(error.code === "MODULE_NOT_FOUND" ? "Run from a project with TypeScript installed." : error.message)
  process.exitCode = 2
}
