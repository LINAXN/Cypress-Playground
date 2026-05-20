/// <referece type ="cypress" />
describe('Login Tests', () => {
  beforeEach(() => {
    cy.loginToApp();
  })
  it('Login with valid credentials', () => {
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.url().should('include', '/inventory.html')
    cy.get('.title').should('have.text', 'Products')    
  })



})