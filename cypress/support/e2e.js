
// Import commands.js using ES2015 syntax:
import './transferencia'
import './login'

Cypress.Commands.add('loginSucesso', () => {
    cy.preencherDados(css, dados)
    cy.preencherDados(css, dados)
    cy.clicarBotao(css)
    cy.verificaTexto(css, msg)
})
