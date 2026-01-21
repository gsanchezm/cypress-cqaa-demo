describe('AI Prompt - Simple login', () => {
    it('logs in and verifies UI', () => {
        const username = String(Cypress.env('username') ?? 'Heath93')
        const password = String(Cypress.env('password') ?? 's3cret')
        cy.prompt(
            [
                'visit http://localhost:3000/signin',
                'type {{username}} in the username field',
                'type {{password}} in the password field',
                'click the sign in button',
                'verify the left navigation menu is visible',
                'verify the user avatar is visible',
            ],
            {
                placeholders: { username, password },
            },
        )
    })
})
