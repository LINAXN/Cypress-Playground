describe("Removing Items from the Cart", () => {
 beforeEach(() => {
    cy.loginSuccessfulToApp();
  })
  it("should remove one item from the cart and continue shopping", () => {
cy.get('#add-to-cart-sauce-labs-backpack').click()
cy.get('#remove-sauce-labs-backpack').should('be.visible')
cy.get('.shopping_cart_link').click()
cy.get('#remove-sauce-labs-backpack').click()
cy.get('.cart_item').should('have.length', 0)
cy.get('#continue-shopping').click()
cy.url().should('include', '/inventory.html')
cy.get('#add-to-cart-sauce-labs-backpack')
  .should('be.visible')
  .and('contain', 'Add to cart')
  })

    it("should remove one item from the inventory page", () => {
cy.get('#add-to-cart-sauce-labs-backpack').click()
cy.get('#remove-sauce-labs-backpack').should('be.visible').and('contain', 'Remove')
cy.get('#remove-sauce-labs-backpack').click()

cy.get('#add-to-cart-sauce-labs-backpack')
  .should('be.visible')
  .and('contain', 'Add to cart')
  })
  })
