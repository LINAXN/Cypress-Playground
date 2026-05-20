/// <referece type ="cypress" />

describe("Adding Items to the Cart", () => {
 beforeEach(() => {
    cy.loginSuccessfulToApp();
  })

it("should add one items to the cart", () => {
cy.get('#add-to-cart-sauce-labs-backpack').click()
cy.get('#remove-sauce-labs-backpack').should('be.visible')
cy.get('.shopping_cart_link').click()
cy.get('.cart_item').should('have.length', 1)

cy.get('.inventory_item_name')
  .invoke('text')
  .then((text) => {
    cy.log('Product Name: ' + text)
  })
})


it("should add multiple items to the cart", () => {
cy.get('.inventory_container .inventory_list').find('.inventory_item').each(($el, index, $list) => {
    const itemName = $el.find('.inventory_item_name').text()    
    const itemPrice = $el.find('.inventory_item_price').text()
    cy.log('Item Name: ' + itemName + ' - Price: ' + itemPrice)
    $el.find('button').click()
cy.get('.shopping_cart_link').click()

cy.get('.cart_item').should('have.length', 6)

cy.get('.inventory_item_name').each(($el) => {

  cy.log($el.text())


  })
  })
})



})
