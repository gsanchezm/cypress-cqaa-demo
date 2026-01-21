type ExpectedOutcome = 'success' | 'error'

type UserCase = {
  name: string
  username: string
  password: string
  expected: ExpectedOutcome
}

const cases = require('../../../fixtures/ai/users.json') as UserCase[]

const postLoginStepsByExpected: Record<ExpectedOutcome, string[]> = {
  success: [
    'Then verify the left navigation menu is visible',
    'And verify the "New" button is visible',
  ],
  error: [
    'Then verify an error message is displayed on the sign in page',
  ],
}

// Guard clauses 
function validateCase(tc: UserCase): void {
  const missing: string[] = []
  if (!tc?.name) missing.push('name')
  if (!tc?.username) missing.push('username')
  if (!tc?.password) missing.push('password')
  if (!tc?.expected) missing.push('expected')

  if (missing.length) {
    throw new Error(`Invalid fixture entry. Missing: ${missing.join(', ')}. Entry: ${JSON.stringify(tc)}`)
  }

  // guard: expected debe existir en el mapa
  if (!(tc.expected in postLoginStepsByExpected)) {
    throw new Error(`Invalid expected="${tc.expected}". Allowed: ${Object.keys(postLoginStepsByExpected).join(', ')}`)
  }
}

describe('AI Prompt - Data Driven Login (1 test per case)', () => {
  // guard: fixture vacío
  if (!Array.isArray(cases) || cases.length === 0) {
    throw new Error('Fixture ai/users.json is empty or not an array')
  }

  cases.forEach((tc) => {
    validateCase(tc)

    it(`[${tc.expected}] ${tc.name}`, () => {
      const username = String(tc.username)
      const password = String(tc.password)

      cy.prompt(
        [
          'Given the user visits "/signin"',
          'When the user types {{username}} in the username field',
          'And the user types {{password}} in the password field',
          'And the user clicks the sign in button',
        ],
        { placeholders: { username, password } }
      )

      // Post-asserts
      cy.prompt(postLoginStepsByExpected[tc.expected])
    })
  })
})