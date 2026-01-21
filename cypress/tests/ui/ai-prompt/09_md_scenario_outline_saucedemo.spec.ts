import {
    parsePromptMarkdown,
    renderPlaceholders,
    normalizeStep,
  } from '../../../support/promptMarkdown'
  
  type UserKey = 'valid_user' | 'locked_out_user' | 'empty'
  type Outcome = 'access' | 'error'
  
  type ExampleRow = {
    description: string
    userKey: UserKey
    outcome: Outcome
    message: string
  }
  
  const baseUrl = 'https://www.saucedemo.com/'
  const mdPath = 'cypress/prompts/saucedemo/auth_outline.md'
  
  // --- Scenario Outline examples (your table) ---
  const examples: ExampleRow[] = [
    { description: 'valid login', userKey: 'valid_user', outcome: 'access', message: '' },
    {
      description: 'invalid login',
      userKey: 'locked_out_user',
      outcome: 'error',
      message: 'Epic sadface: Sorry, this user has been locked out.',
    },
    {
      description: 'missing credentials',
      userKey: 'empty',
      outcome: 'error',
      message: 'Epic sadface: Username is required',
    },
  ]
  
  // --- userKey -> concrete credential actions (NO empty-string typing) ---
  const credentialStepsByUserKey: Record<UserKey, () => string[]> = {
    valid_user: () => [
      'When the user types "standard_user" in the Username field',
      'And the user types "secret_sauce" in the Password field',
      'And the user clicks the Login button',
    ],
    locked_out_user: () => [
      'When the user types "locked_out_user" in the Username field',
      'And the user types "secret_sauce" in the Password field',
      'And the user clicks the Login button',
    ],
    empty: () => [
      // ✅ avoids: type ""
      'When the user clears the Username field',
      'And the user clears the Password field',
      'And the user clicks the Login button',
    ],
  }
  
  // --- outcome -> deterministic verification steps (maps, no if/else) ---
  const outcomeStepsByOutcome: Record<Outcome, (message: string) => string[]> = {
    access: () => [
      'Then verify the URL contains "/inventory.html"',
      'And verify the "Products" header is visible',
    ],
    error: (message) => [
      `Then verify an error message is displayed with text "${message}"`,
    ],
  }
  
  // --- Guard clauses (validate examples + maps) ---
  function validateRow(row: ExampleRow) {
    const missing: string[] = []
  
    if (!row?.description) missing.push('description')
    if (!row?.userKey) missing.push('userKey')
    if (!row?.outcome) missing.push('outcome')
    if (row.outcome === 'error' && !row.message) missing.push('message (required for error)')
  
    if (missing.length) {
      throw new Error(`Invalid example row. Missing: ${missing.join(', ')}. Row: ${JSON.stringify(row)}`)
    }
  
    if (!(row.userKey in credentialStepsByUserKey)) {
      throw new Error(`Unknown userKey "${row.userKey}". Allowed: ${Object.keys(credentialStepsByUserKey).join(', ')}`)
    }
  
    if (!(row.outcome in outcomeStepsByOutcome)) {
      throw new Error(`Unknown outcome "${row.outcome}". Allowed: ${Object.keys(outcomeStepsByOutcome).join(', ')}`)
    }
  }
  
  // --- Compile: outline-style steps -> executable prompt steps ---
  function compileSteps(expandedSteps: string[], row: ExampleRow): string[] {
    // Normalize all expanded steps to improve matching robustness
    const steps = expandedSteps.map(normalizeStep)
  
    // Build handler keys based on the *expanded* MD lines (after placeholders)
    const credentialLine = normalizeStep(`When SauceLab user submit credentials as "${row.userKey}"`)
    const outcomeLine = normalizeStep(`Then "${row.outcome}" should happen with message "${row.message}"`)
  
    const handlers: Record<string, () => string[]> = {
      // If you ever add this phrase in MD, it becomes a real visit
      [normalizeStep('Given the application is launched')]: () => [
        `Given the user visits "${baseUrl}"`,
      ],
  
      // Credentials: expand to concrete steps
      [credentialLine]: () => credentialStepsByUserKey[row.userKey](),
  
      // Outcome: expand to deterministic checks
      [outcomeLine]: () => outcomeStepsByOutcome[row.outcome](row.message),
    }
  
    // Default: keep step as-is if no handler matches
    return steps.flatMap((s) => handlers[s]?.() ?? [s])
  }
  
  describe('AI Prompt - Scenario Outline from Markdown (SauceDemo)', () => {
    examples.forEach((row) => {
      validateRow(row)
  
      it(row.description, () => {
        cy.readFile(mdPath).then((md) => {
          const templateSteps = parsePromptMarkdown(md)
  
          // Expand placeholders for this row
          const expanded = templateSteps.map((s) =>
            renderPlaceholders(s, {
              baseUrl,
              userKey: row.userKey,
              outcome: row.outcome,
              message: row.message,
            })
          )
  
          // Compile outline steps -> concrete steps
          const compiled = compileSteps(expanded, row)
  
          // Execute
          cy.prompt(compiled)
        })
      })
    })
  })
  