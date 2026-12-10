import { expect, test } from 'vitest'
import { runInlineTests, runVitest, ts } from '../../test-utils'

test('run mode does not get stuck when TTY', async () => {
  const { vitest } = await runVitest({
    root: './fixtures/fails',
    include: ['unhandled.test.ts'],
    onUnhandledError(err) {
      if (err.message === 'some error') {
        return false
      }
    },
    // jsdom also prints a warning, but we don't care for our use case
    onConsoleLog() {
      return false
    },
  })

  // Regression #3642
  expect(vitest.stderr).toBe('')
})

test.for(['threads', 'vmThreads'])(
  'ignored unhandled error sent while the worker closes is not reported as an error in %s',
  async (pool) => {
    let resolveFirstLog!: () => void
    const firstLogPending = new Promise<void>((resolve) => {
      resolveFirstLog = resolve
    })
    const seenErrors: string[] = []

    try {
      const { stderr, testTree } = await runInlineTests(
        {
          'late-error.test.ts': ts`
            import { test } from 'vitest'

            test('logs and triggers an ignored unhandled rejection during teardown', () => {
              console.log('first')
              setTimeout(() => {
                console.log('second')
                Promise.reject(new Error('ignored late error'))
              }, 10)
            })
          `,
        },
        {
          pool,
          onUnhandledError(error) {
            seenErrors.push(error.message)
            if (error.message === 'ignored late error') {
              return false
            }
          },
          reporters: [
            'verbose',
            {
              async onUserConsoleLog(log) {
                const text = log.content.trim()
                if (text === 'first') {
                  await firstLogPending
                } else if (text === 'second') {
                  resolveFirstLog()
                }
              },
            },
          ],
        },
      )

      expect(seenErrors).toEqual(['ignored late error'])
      expect(stderr).toBe('')
      expect(testTree()).toMatchInlineSnapshot(`
        {
          "late-error.test.ts": {
            "logs and triggers an ignored unhandled rejection during teardown": "passed",
          },
        }
      `)
    } finally {
      resolveFirstLog()
    }
  },
)
