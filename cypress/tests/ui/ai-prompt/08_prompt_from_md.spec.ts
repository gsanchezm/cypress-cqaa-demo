import { parsePromptMarkdown } from '../../../support/promptFile'

describe('AI Prompt - Prompts from Markdown file', () => {
  it('runs prompt steps loaded from .md', () => {
    const username = String(Cypress.env('username') ?? 'Heath93')
    const password = String(Cypress.env('password') ?? 's3cret')

    cy.readFile('cypress/prompts/login_gherkin.md').then((md) => {
      const steps = parsePromptMarkdown(md)

      cy.prompt(steps, {
        placeholders: { username, password },
      })
    })
  })
})