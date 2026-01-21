describe('AI Prompt - Hybrid (seed + programmatic login + prompt assertions)', () => {
    beforeEach(() => {
      const username = String(Cypress.env('username') ?? 'Heath93')
      // RWA usa esto en sus tests reales de "New Transaction"
      cy.task('db:seed') // si ya existe en tu repo local, esto funciona tal cual
      cy.loginByXstate(username) // comando custom de RWA
    })
  
    it('uses prompt to validate intent-level UI', () => {
      cy.prompt([
        'verify the transaction feed is visible',
        'verify the "New" button is visible',
        'verify the user avatar is visible',
      ])
    })
  })
  