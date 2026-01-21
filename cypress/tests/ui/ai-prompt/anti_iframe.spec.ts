describe('ANTI - cy.prompt with iframe (expected to fail / not supported)', () => {
    it('tries to type inside iframe using cy.prompt', () => {
      cy.prompt([
        'visit https://the-internet.herokuapp.com/iframe',
        'type "Hello from AI" inside the editor iframe',
        'verify the editor contains "Hello from AI"',
      ])
    })
  })  