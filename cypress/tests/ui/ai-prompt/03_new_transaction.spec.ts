describe('AI Prompt - New transaction (UI only)', () => {
    it('creates a payment transaction', () => {
        const username = String(Cypress.env('username') ?? 'Heath93')
        const password = String(Cypress.env('password') ?? 's3cret')
        cy.prompt(
            [
                'visit http://localhost:3000/signin',
                'type {{username}} in the username field',
                'type {{password}} in the password field',
                'click the sign in button',

                'click the "New" button',
                'type "dar" in the search field to search for a user',
                'select the first user in the tabled result filtered',
                'type "5" in the amount field',
                'type "AI prompt demo payment" in the note field',
                'click the "Pay" button',
                'verify a success notification is shown',
            ],
            {
                placeholders: { username, password },
            },
        )
    })
})  