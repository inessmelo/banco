// Import commands.js using ES2015 syntax:
import './transferencia'
import './login'

Cypress.Commands.add('loginSucesso', (user, pass) => {
    cy.visit('http://localhost:4000/')
    cy.title('Banco')
    cy.preencherDados('#username', user, user)
    cy.preencherDados('#senha', pass, pass)
    cy.clicarBotao('button[onclick="login()"]')
    cy.verificaTexto('h4', 'Realizar Transferência')
})