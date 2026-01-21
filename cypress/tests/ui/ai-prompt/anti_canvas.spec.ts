describe('ANTI - cy.prompt with canvas (expected to fail / not supported)', () => {
    it('tries to click something inside canvas', () => {
      cy.prompt([
        'visit https://seleniumbase.io/other/canvas',
        'Click on the square in the rectangle',
        'verify one popup with text "You clicked on the square" appears',
      ])
    })
  })  