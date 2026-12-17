// Run from a TypeScript project. Compile and execute only these synthetic fixtures.
import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { cpSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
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
