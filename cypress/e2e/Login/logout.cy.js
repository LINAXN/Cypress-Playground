/// <referece type ="cypress" />
describe('Logout Tests', () => {
  beforeEach(() => {
    cy.loginSuccessfulToApp();
  })
  it('Logout from the app', () => {
    cy.get('.bm-burger-button').click()
    cy.get('#logout_sidebar_link').click()
  cy.get('.login_logo').should('include.text', 'Swag Labs')
    cy.get('#login-button').should('be.visible')
  })

})