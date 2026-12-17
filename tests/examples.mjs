// The Python test injects the actual guide examples before these assertions.
import assert from 'node:assert/strict'

const tokenHost = { generateToken: async () => ({ result: { token: 'fixture' } }) }
assert.equal(await getSessionToken(tokenHost), 'fixture')
await assert.rejects(getSessionToken(undefined))
await assert.rejects(getSessionToken({ generateToken: async () => ({ success: false }) }))
await assert.rejects(getSessionToken({ generateToken: async () => ({ result: {} }) }))
await assert.rejects(getSessionToken({ generateToken: async () => { throw Error('denied') } }))

for (const [appearance, expected] of [[1, 'light'], ['2', 'dark'], [9, 'system']]) {
  const host = { getDeviceInfo: async () => ({ result: { appearance } }) }
  assert.equal(await hostTheme(host, 'system'), expected)
}
assert.equal(await hostTheme(undefined, 'system'), 'system')
assert.equal(await hostTheme({getDeviceInfo: async () => { throw Error('denied') }}, 'light'), 'light')

const success = 'https://example.org/done'
const failure = 'https://example.org/cancel'
let captured
configureReturn({ paymentConfig: raw => { captured = JSON.parse(raw) } }, success, failure)
assert.deepEqual(captured, {
  callbackSuccessUrlList: [success], callbackFailureUrlList: [failure],
  successPageName: 'paid.html', failurePageName: 'failed.html'
})
assert.throws(() => configureReturn(undefined, success, failure))
