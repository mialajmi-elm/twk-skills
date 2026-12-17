// Run from a TypeScript project. Compile and execute only these synthetic fixtures.
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { cpSync, readFileSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { test, after } from "node:test"

const require = createRequire(resolve("package.json"))
const root = fileURLToPath(new URL("../skills/twk-dev/", import.meta.url))
const dir = mkdtempSync(join(tmpdir(), "twk-types-"))
after(() => rmSync(dir, { recursive: true, force: true }))
const fixture = (name, text) => {
  const path = join(dir, name)
  writeFileSync(path, text)
  return path
}
function run(status, ...args) {
  const result = spawnSync(process.execPath, args, { encoding: "utf8" })
  assert.equal(result.status, status, result.stderr + result.stdout)
  return result.stdout
}

test("strict compilation, host binding, success, denial and failure", async () => {
  cpSync(join(root, "assets"), dir, { recursive: true })
  const consumer = fixture("consumer.ts", `
    import { TwkService } from "./twk-service"
    import { DeviceAppearance } from "./types/twk-enums"
    const theme: Promise<DeviceAppearance> = new TwkService().getDeviceInfo().then(d => d.appearance)
    import { BloodType, Gender, UrlType, LivenessCheckConfigurationType as Key } from "./types/twk-enums"
    const service = new TwkService()
    const health: Promise<string> = service.getUserHealthStatus().then(data => data.health_status)
    const code: Promise<number> = service.V2.getUserNationality().then(data => data.nationality_code)
    const model: Promise<string> = service.V2.getUserVehicles().then(data => data.vehicles[0].model_ar)
    const date: Promise<string | undefined> = service.getUserVehicles().then(data => data.vehicles[0].last_periodic_inspection_date)
    // @ts-expect-error The base vehicle shape has no localized model fields.
    service.getUserVehicles().then(data => data.vehicles[0].model_ar)
    // @ts-expect-error The fixture contains dependents but the helper has no such method.
    service.getUserDependents()
    const blood: Promise<BloodType> = service.getUserBloodType().then(d => d.blood_type)
    service.getUserSponsors(18, 30, Gender.Male)
    service.openUrl("https://example.org", UrlType.Http)
    service.livenessCheckCamera([{ configurationType: Key.FaceDetectionEnabled, configurationValue: true }])
    // @ts-expect-error Detection switches are booleans.
    service.livenessCheckCamera([{ configurationType: Key.FaceDetectionEnabled, configurationValue: 1 }])
    // @ts-expect-error URL scheme codes are finite.
    service.openUrl("https://example.org", 99)
    // @ts-expect-error Arbitrary attachment types are not supported.
    service.share("test.bin", "", "application/octet-stream")
    // @ts-expect-error V2 exposes separate localized names.
    service.V2.getUserFullName().then(person => person.full_name)
    const token: Promise<string> = new TwkService().generateToken()
    window.TWK?.setPaymentConfiguration?.(["ok"], ["cancel"], "ok.html", "cancel.html")
    // @ts-expect-error The callback lists cannot be strings.
    window.TWK?.setPaymentConfiguration?.("ok", "cancel", "ok.html", "cancel.html")
    // @ts-expect-error Unverified methods must not silently type-check.
    window.TWK?.madeUpMethod()
  `)
  run(0, require.resolve("typescript/bin/tsc"), "--strict", "--target", "es2020",
    "--module", "commonjs", "--outDir", join(dir, "out"), consumer)
  const { TwkService } = require(join(dir, "out/twk-service.js"))
  const ok = result => ({ success: true, result })
  const host = {
    value: "fixture",
    async generateToken() { return ok({ token: this.value }) },
    async getDeviceInfo() { return ok({ appearance: "2", app_language: "ar" }) },
    async askCameraPermission() { return ok({ granted: false }) }
  }
  const service = new TwkService(() => host)
  assert.equal(await service.generateToken(), "fixture")
  const { DeviceAppearance } = require(join(dir, "out/types/twk-enums.js"))
  for (const value of Object.values(DeviceAppearance)) {
    for (const appearance of [value, String(value)]) {
      host.getDeviceInfo = async () => ok({ appearance, app_language: "ar" })
      assert.equal((await service.getDeviceInfo()).appearance, value)
    }
  }
  assert.equal(await service.requestCameraPermission(), false)
  await assert.rejects(new TwkService().generateToken(), { reason: "unavailable" })
  const image = { file_name: "fixture.png", data: "fixture", mime_type: "image/png" }
  for (const operation of ["livenessCheckCamera", "livenessCheckImageFromGallery", "livenessCheckImageFromFiles"]) {
    host[operation] = async () => ok({ granted: false })
    await assert.rejects(service[operation](), { reason: "failed" })
    host[operation] = async () => ok({})
    await assert.rejects(service[operation](), { reason: "malformed" })
    host[operation] = async () => ok(image)
    assert.equal(await service[operation](), image)
  }
  host.generateToken = async () => ({ success: false, result: "fixture" })
  await assert.rejects(service.generateToken(), { reason: "failed", message: "TWK call failed" })
  host.generateToken = async () => { throw Error("fixture") }
  await assert.rejects(service.generateToken(), { reason: "rejected", message: "TWK call rejected" })
  host.generateToken = async () => ok({ token: " " })
  host.askCameraPermission = async () => ok({ granted: "false" })
  host.getDeviceInfo = async () => ok({ appearance: 3 })
  for (const call of ["generateToken", "getDeviceInfo", "requestCameraPermission"])
    await assert.rejects(service[call](), { reason: "malformed" })
})

test("audit detects drift, respects method scope and never executes the helper", () => {
  const script = join(root, "scripts/audit-helper-types.mjs")
  const js = fixture("helper.js", `
    throw Error("Do not execute")
    window.TWK = {
      version: "fixture",
      generateToken: function () {},
      getDeviceInfo() {},
      setPaymentConfiguration(a, b, c, d) {
        if (!Array.isArray(a) || !Array.isArray(b)) throw Error()
      }
    }
    window.TWK.V2 = { generateToken: () => {} }
  `)
  const types = fixture("fixture.d.ts", `
    interface Window { TWK: Helper }
    interface Helper {
      generateToken(): Promise<any>
      setPaymentConfiguration(a: string, b: string, c: string, d: string): void
      V2: { generateToken: (unused: string) => Promise<{ result: any }> }
      old(): void
      other: any
    }
  `)
  const report = JSON.parse(run(1, script, js, types))
  assert.equal(report.runtime, 4)
  assert.deepEqual(report.issues, [
    "TWK.V2.generateToken: parameter count differs (helper 0)",
    "TWK.V2.generateToken: untyped response",
    "TWK.generateToken: untyped response",
    "TWK.getDeviceInfo: missing declaration",
    "TWK.old: missing runtime method",
    "TWK.other: missing runtime method",
    "TWK.other: untyped member",
    "TWK.setPaymentConfiguration: expected an array for a",
    "TWK.setPaymentConfiguration: expected an array for b"
  ])
  const selected = JSON.parse(run(1, script, js, types, "TWK.generateToken"))
  assert.deepEqual(selected.issues, ["TWK.generateToken: untyped response"])
  const template = join(dir, "types/twk.d.ts")
  cpSync(join(root, "assets/types"), join(dir, "types"), { recursive: true })
  const clean = JSON.parse(run(0, script, js, template, "TWK.V2.generateToken", "TWK.setPaymentConfiguration"))
  assert.deepEqual(clean.issues, [])
  run(2, script, fixture("unknown.js", "window.TWK = load()"), types)
})

test("coverage table, declared methods, JSDoc and service forwarding agree", async () => {
  const ts = require("typescript")
  const guide = readFileSync(join(root, "references/helper-coverage.md"), "utf8")
  const inventory = new Map(guide.split("\n").filter(line => line.startsWith("| ") &&
    line.includes("`") && line.includes("1.14")).map(line => {
    const [, method] = line.split("`")
    return [method, Number(line.split("|")[2])]
  }))
  assert.equal(inventory.size, 81)
  const methods = new Map()
  const assets = join(root, "assets")
  for (const file of ["twk-service.ts", ...require("node:fs").readdirSync(join(assets, "types")).map(f => "types/" + f)]) {
    const source = ts.createSourceFile(file, readFileSync(join(assets, file), "utf8"), ts.ScriptTarget.Latest, true)
    for (const decl of source.statements) {
      if (!decl.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword)) continue
      assert.ok(decl.jsDoc?.length, "Missing doc for " + decl.getText().slice(0, 65))
      for (const member of decl.members ?? []) {
        if (!ts.isMethodSignature(member) && !ts.isMethodDeclaration(member)) continue
        if (member.modifiers?.some(m => m.kind === ts.SyntaxKind.PrivateKeyword)) continue
        const name = member.name.getText()
        assert.ok(member.jsDoc?.length, "Missing doc for " + name)
        if (file === "types/twk.d.ts")
          methods.set((decl.name.text === "TwkV2" ? "V2." : "") + name, member.parameters.length)
      }
    }
  }
  assert.deepEqual(methods, inventory)
  const consumer = fixture("forward.ts", 'export { TwkService } from "./assets/twk-service"')
  cpSync(assets, join(dir, "assets"), { recursive: true })
  run(0, require.resolve("typescript/bin/tsc"), "--strict", "--target", "es2020",
    "--module", "commonjs", "--outDir", join(dir, "forward"), consumer)
  const { TwkService } = require(join(dir, "forward/forward.js"))
  const { KnownErrorCode } = require(join(dir, "forward/assets/types/twk-enums.js"))
  const host = { V2: {} }
  const service = new TwkService(() => host)
  for (const [key, arity] of inventory) {
    const v2 = key.startsWith("V2.")
    const receiver = v2 ? host.V2 : host
    const target = v2 ? service.V2 : service
    const name = key.split(".").pop()
    const args = Array.from({ length: arity }, (_, index) => index)
    const sync = ["setPaymentConfiguration", "startApiIntercept", "logConsolErrors"].includes(name)
    const calls = []
    receiver[name] = function (...received) {
      calls.push([this === receiver, received])
      if (!sync) return Promise.resolve({ success: false, result: { code: KnownErrorCode.PermissionDenied } })
    }
    if (sync) assert.equal(target[name](...args), undefined)
    else await assert.rejects(target[name](...args), { reason: "failed", code: KnownErrorCode.PermissionDenied })
    assert.deepEqual(calls, [[true, args]], key)
    delete receiver[name]
    if (sync) assert.throws(() => target[name](...args), { reason: "unavailable" })
    else await assert.rejects(target[name](...args), { reason: "unavailable" })
  }
})

test("mock endpoint annotations agree on both sides of the service", () => {
  const ts = require("typescript")
  function mappings(file) {
    const source = ts.createSourceFile(file, readFileSync(join(root, "assets", file), "utf8"), ts.ScriptTarget.Latest, true)
    const map = new Map()
    for (const node of source.statements) {
      for (const member of node.members ?? []) {
        const tags = ts.getJSDocTags(member)
        const endpoint = tags.find(tag => tag.tagName.text === "endpoint")
        if (!endpoint) continue
        const name = (node.name.text.startsWith("TwkV2") ? "V2." : "") + member.name.text
        assert.ok(tags.some(tag => tag.tagName.text === "source" && tag.getText().includes("devportal.tawakkalna.sa")), name)
        map.set(name, endpoint.comment.trim())
      }
    }
    return map
  }
  const raw = mappings("types/twk.d.ts")
  assert.equal(new Set(raw.values()).size, 34)
  assert.deepEqual(mappings("twk-service.ts"), raw)
})

test("mock audit catches drift without printing fixture values", () => {
  const script = join(root, "scripts/audit-mock-profile.mjs")
  const sample = [
    { path: "user_data/health_status", return: { health_status: "private-fixture" } },
    { path: "/user_data/health_status", return: { health_status: 42 } },
    { path: "/v2/user_data/nationality_name", return: {
      nationality_code: 1, nationality_name_ar: "", nationality_name_en: "", unexpected: "private-fixture"
    } },
    { path: "user_data/dependents", return: { dependents: [] } },
    { path: "/user_data/user_document_number", return: { document_type: 1, document_number: "fixture" } },
    { path: "/v2/user_data/vehicles", return: { vehicles: [{ model_ar: 123 }] } },
    { path: "/private-fixture", return: {} }
  ]
  const file = fixture("profile.json", JSON.stringify({ mock_endpoints: sample }))
  const output = run(1, script, file)
  assert.ok(!output.includes("private-fixture"))
  const report = JSON.parse(output)
  assert.deepEqual(report.fixtureOnly, ["/user_data/dependents"])
  assert.equal(report.mappedMethods, 4)
  assert.ok(report.issues.includes("Duplicate endpoint: /user_data/health_status"))
  assert.ok(report.issues.includes("Missing: /authenticate/generatetoken"))
  assert.ok(report.issues.includes("Unmapped endpoint at index 6"))
  for (const path of ["/user_data/health_status", "/v2/user_data/nationality_name", "/v2/user_data/vehicles"])
    assert.ok(report.issues.some(issue => issue.startsWith(path + ": TS")), path)
  assert.ok(!report.issues.some(issue => issue.includes("user_document_number")))
  run(2, script, fixture("broken.json", "invalid"))
})
