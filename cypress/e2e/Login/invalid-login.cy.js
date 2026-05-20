/// <referece type ="cypress" />
describe('Login Tests', () => {
  beforeEach(() => {
    cy.loginToApp();
  })
  it('Login with invalid password credentials', () => {
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce1')
    cy.get('#login-button').click()
    cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Username and password do not match any user in this service')
 cy.get('[data-prefix="fas"]').should('be.visible')
  })

   it('Login with invalid username credentials', () => {
    cy.get('#user-name').type('standard_user1')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Username and password do not match any user in this service')
 cy.get('[data-prefix="fas"]').should('be.visible')
  })

     it('Login with empty username credentials', () => {

    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()
    cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Username is required')
 cy.get('[data-prefix="fas"]').should('be.visible')
  })

     it('Login with empty password credentials', () => {
    cy.get('#user-name').type('standard_user')

    cy.get('#login-button').click()
    cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Password is required')
 cy.get('[data-prefix="fas"]').should('be.visible')
  })
  
     it('Login with empty username and password credentials', () => {

    cy.get('#login-button').click()
    cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Username is required')
    cy.get('[data-prefix="fas"]').should('be.visible')

  })
      it('Login with capitalized username and password credentials', () => {
    cy.get('#user-name').type('STANDARD_USER')
    cy.get('#password').type('SECRET_SAUCE')
    cy.get('#login-button').click()
    cy.get('[data-test="error"]').should('have.text', 'Epic sadface: Username and password do not match any user in this service')
    // cy.get('[data-prefix="fas"]').should('be.visible')

  })


  



})