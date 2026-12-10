import { rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { beforeEach, describe, expect, test } from 'vitest'
import { runInlineTests, runVitest, ts } from '#test-utils'

const root = './fixtures/reporters/reporter-error'
const reportsDir = resolve(root, '.vitest/blob')

beforeEach(() => {
  rmSync(reportsDir, { force: true, recursive: true })
})

describe('reporter errors', () => {
  test('onTestRunStart in normal run', async () => {
    let onTestRunEndCalled = false
    const result = await runVitest({
      root,
      reporters: [
        {
          onTestRunStart() {
            throw new Error('reporter error: onTestRunStart')
          },
          onTestRunEnd() {
            onTestRunEndCalled = true
          },
        },
      ],
    })
    expect(result.stderr).toContain('reporter error: onTestRunStart')
    expect(result.errorTree()).toMatchInlineSnapshot(`{}`)
    expect(onTestRunEndCalled).toBe(false)
    expect(result.exitCode).toBe(1)
  })

  test('onTestRunStart in --merge-reports', async () => {
    await runVitest({
      root,
      reporters: ['blob'],
    })

    let onTestRunEndCalled = false
    const result = await runVitest({
      root,
      mergeReports: reportsDir,
      reporters: [
        {
          onTestRunStart() {
            throw new Error('reporter error: onTestRunStart')
          },
          onTestRunEnd() {
            onTestRunEndCalled = true
          },
        },
      ],
    })
    expect(result.stderr).toContain('reporter error: onTestRunStart')
    expect(result.errorTree()).toMatchInlineSnapshot(`{}`)
    expect(onTestRunEndCalled).toBe(false)
    expect(result.exitCode).toBe(1)
  })

  test('onTestModuleQueued in normal run', async () => {
    let didThrow = false
    let onTestRunEndCalled = false
    const result = await runVitest({
      root,
      reporters: [
        {
          onTestModuleQueued() {
            didThrow = true
            throw new Error('reporter error: onTestModuleQueued')
          },
          onTestRunEnd() {
            onTestRunEndCalled = true
          },
        },
      ],
    })
    expect(result.errorTree()).toMatchInlineSnapshot(`
      {
        "__unhandled_errors__": [
          "reporter error: onTestModuleQueued",
        ],
        "basic.test.ts": {
          "basic": "passed",
        },
      }
    `)
    expect({ didThrow, onTestRunEndCalled, exitCode: result.exitCode }).toMatchInlineSnapshot(`
      {
        "didThrow": true,
        "exitCode": 1,
        "onTestRunEndCalled": true,
      }
    `)
  })

  test('onTestModuleQueued in --merge-reports', async () => {
    await runVitest({
      root,
      reporters: ['blob'],
    })

    let didThrow = false
    let onTestRunEndCalled = false
    const result = await runVitest({
      root,
      mergeReports: reportsDir,
      reporters: [
        {
          onTestModuleQueued() {
            didThrow = true
            throw new Error('reporter error: onTestModuleQueued')
          },
          onTestRunEnd() {
            onTestRunEndCalled = true
          },
        },
      ],
    })
    expect(result.errorTree()).toMatchInlineSnapshot(`
      {
        "__unhandled_errors__": [
          "reporter error: onTestModuleQueued",
        ],
        "basic.test.ts": {
          "basic": "passed",
        },
      }
    `)
    expect({ didThrow, onTestRunEndCalled, exitCode: result.exitCode }).toMatchInlineSnapshot(`
      {
        "didThrow": true,
        "exitCode": 1,
        "onTestRunEndCalled": true,
      }
    `)
  })

  test('onTestModuleCollected in normal run', async () => {
    let didThrow = false
    let onTestRunEndCalled = false
    const result = await runVitest({
      root,
      reporters: [
        {
          onTestModuleCollected() {
            didThrow = true
            throw new Error('reporter error: onTestModuleCollected')
          },
          onTestRunEnd() {
            onTestRunEndCalled = true
          },
        },
      ],
    })
    expect(result.errorTree()).toMatchInlineSnapshot(`
      {
        "__unhandled_errors__": [
          "reporter error: onTestModuleCollected",
        ],
        "basic.test.ts": {
          "basic": "passed",
        },
      }
    `)
    expect({ didThrow, onTestRunEndCalled, exitCode: result.exitCode }).toMatchInlineSnapshot(`
      {
        "didThrow": true,
        "exitCode": 1,
        "onTestRunEndCalled": true,
      }
    `)
  })

  test('onTestModuleCollected in --merge-reports', async () => {
    await runVitest({
      root,
      reporters: ['blob'],
    })

    let didThrow = false
    let onTestRunEndCalled = false
    const result = await runVitest({
      root,
      mergeReports: reportsDir,
      reporters: [
        {
          onTestModuleCollected() {
            didThrow = true
            throw new Error('reporter error: onTestModuleCollected')
          },
          onTestRunEnd() {
            onTestRunEndCalled = true
          },
        },
      ],
    })
    expect(result.errorTree()).toMatchInlineSnapshot(`
      {
        "__unhandled_errors__": [
          "reporter error: onTestModuleCollected",
        ],
        "basic.test.ts": {
          "basic": "passed",
        },
      }
    `)
    expect({ didThrow, onTestRunEndCalled, exitCode: result.exitCode }).toMatchInlineSnapshot(`
      {
        "didThrow": true,
        "exitCode": 1,
        "onTestRunEndCalled": true,
      }
    `)
  })

  test('onTaskUpdate in normal run', async () => {
    let didThrow = false
    let onTestRunEndCalled = false
    const result = await runVitest({
      root,
      reporters: [
        {
          onTaskUpdate() {
            didThrow = true
            throw new Error('reporter error: onTaskUpdate')
          },
          onTestRunEnd() {
            onTestRunEndCalled = true
          },
        },
      ],
    })
    expect(result.errorTree()).toMatchInlineSnapshot(`
      {
        "__unhandled_errors__": [
          "reporter error: onTaskUpdate",
        ],
        "basic.test.ts": {
          "basic": "passed",
        },
      }
    `)
    expect({ didThrow, onTestRunEndCalled, exitCode: result.exitCode }).toMatchInlineSnapshot(`
      {
        "didThrow": true,
        "exitCode": 1,
        "onTestRunEndCalled": true,
      }
    `)
  })

  test('onTaskUpdate in --merge-reports', async () => {
    await runVitest({
      root,
      reporters: ['blob'],
    })

    let didThrow = false
    let onTestRunEndCalled = false
    const result = await runVitest({
      root,
      mergeReports: reportsDir,
      reporters: [
        {
          onTaskUpdate() {
            didThrow = true
            throw new Error('reporter error: onTaskUpdate')
          },
          onTestRunEnd() {
            onTestRunEndCalled = true
          },
        },
      ],
    })
    expect(result.errorTree()).toMatchInlineSnapshot(`
      {
        "__unhandled_errors__": [
          "reporter error: onTaskUpdate",
        ],
        "basic.test.ts": {
          "basic": "passed",
        },
      }
    `)
    expect({ didThrow, onTestRunEndCalled, exitCode: result.exitCode }).toMatchInlineSnapshot(`
      {
        "didThrow": true,
        "exitCode": 1,
        "onTestRunEndCalled": true,
      }
    `)
  })

  test('onUserConsoleLog in normal run', async () => {
    let didThrow = false
    let onTestRunEndCalled = false
    const result = await runVitest({
      root,
      reporters: [
        {
          onUserConsoleLog(log) {
            if (log.content.includes('trigger-reporter-error')) {
              didThrow = true
              throw new Error('reporter error: onUserConsoleLog')
            }
          },
          onTestRunEnd() {
            onTestRunEndCalled = true
          },
        },
      ],
    })
    expect(result.errorTree()).toMatchInlineSnapshot(`
      {
        "__unhandled_errors__": [
          "reporter error: onUserConsoleLog",
        ],
        "basic.test.ts": {
          "basic": "passed",
        },
      }
    `)
    expect({ didThrow, onTestRunEndCalled, exitCode: result.exitCode }).toMatchInlineSnapshot(`
      {
        "didThrow": true,
        "exitCode": 1,
        "onTestRunEndCalled": true,
      }
    `)
  })

  test('onUserConsoleLog in --merge-reports', async () => {
    await runVitest({
      root,
      reporters: ['blob'],
    })

    let didThrow = false
    let onTestRunEndCalled = false
    const result = await runVitest({
      root,
      mergeReports: reportsDir,
      reporters: [
        {
          onUserConsoleLog(log) {
            if (log.content.includes('trigger-reporter-error')) {
              didThrow = true
              throw new Error('reporter error: onUserConsoleLog')
            }
          },
          onTestRunEnd() {
            onTestRunEndCalled = true
          },
        },
      ],
    })
    expect(result.errorTree()).toMatchInlineSnapshot(`
      {
        "__unhandled_errors__": [
          "reporter error: onUserConsoleLog",
        ],
        "basic.test.ts": {
          "basic": "passed",
        },
      }
    `)
    expect({ didThrow, onTestRunEndCalled, exitCode: result.exitCode }).toMatchInlineSnapshot(`
      {
        "didThrow": true,
        "exitCode": 1,
        "onTestRunEndCalled": true,
      }
    `)
  })

  test('reporter error during teardown does not abort other pending RPC calls', async () => {
    let resolveCollected!: () => void
    const collectedPending = new Promise<void>((resolve) => {
      resolveCollected = resolve
    })
    let resolveModuleEnd!: () => void
    const moduleEndPending = new Promise<void>((resolve) => {
      resolveModuleEnd = resolve
    })

    try {
      const result = await runInlineTests(
        {
          'basic.test.ts': ts`
            import { test } from 'vitest'

            test('logs', () => {
              console.log('first')
            })
          `,
        },
        {
          onUnhandledError(error) {
            if (error.message === 'reporter error: onUserConsoleLog') {
              resolveCollected()
            }
          },
          reporters: [
            'verbose',
            {
              async onTestModuleCollected() {
                await collectedPending
              },
              onTestModuleEnd() {
                resolveModuleEnd()
              },
              async onUserConsoleLog() {
                await moduleEndPending
                await new Promise((resolve) => setTimeout(resolve, 20))
                throw new Error('reporter error: onUserConsoleLog')
              },
            },
          ],
        },
      )

      expect(result.errorTree()).toMatchInlineSnapshot(`
        {
          "__unhandled_errors__": [
            "reporter error: onUserConsoleLog",
          ],
          "basic.test.ts": {
            "logs": "passed",
          },
        }
      `)
      expect(result.exitCode).toBe(1)
    } finally {
      resolveModuleEnd()
      resolveCollected()
    }
  })
})
