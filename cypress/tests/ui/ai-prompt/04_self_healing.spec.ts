describe('AI Prompt - Self-healing demo', () => {
    it('heals when the signin button locator changes', () => {
        const username = String(Cypress.env('username') ?? 'Heath93')
        const password = String(Cypress.env('password') ?? 's3cret')
      cy.prompt(
        [
          'visit http://localhost:3000/signin',
          'type {{username}} in the username field',
          'type {{password}} in the password field',
          'click the sign in button',
          'verify the left navigation menu is visible',
        ],
        {
          placeholders: {
            username,
            password
          },
        }
      )
    })
  })  