describe('AI Prompt - Gherkin style login', () => {
  it('logs in with Given/When/Then steps', () => {
    const username = String(Cypress.env('username') ?? 'Heath93')
    const password = String(Cypress.env('password') ?? 's3cret')

    /* cy.prompt(
      [
        'Given the user is on the "/signin" page',
        'When the user types {{username}} in the username field',
        'And the user types {{password}} in the password field',
        'And the user clicks the sign in button',
        'Then verify the user is successfully logged in',
      ],
      {
        placeholders: { username, password },
      }
    ) */

      cy.prompt(
        [
          'Given the user navigates to "/signin"',
          'When the user types {{username}} in the username field',
          'And the user types {{password}} in the password field',
          'And the user clicks the sign in button',
          'Then verify the URL path is not "/signin" and the left navigation menu is visible',
        ],
        {
          placeholders: { username, password },
        }
      )
  })
})