
// Import commands.js using ES2015 syntax:
import './transferencia'
import './login'

<<<<<<< HEAD
Cypress.Commands.add('loginSucesso', () => {
    cy.preencherDados(css, dados)
    cy.preencherDados(css, dados)
    cy.clicarBotao(css)
    cy.verificaTexto(css, msg)
})
=======
Cypress.Commands.add('loginSucesso', (user, pass) => {
    cy.visit('http://localhost:4000/')
    cy.title('Banco')
    cy.preencherDados('#username', user, user)
    cy.preencherDados('#senha', pass, pass)
    cy.clicarBotao('button[onclick="login()"]')
    cy.verificaTexto('h4', 'Realizar Transferência')
})
>>>>>>> 310be95824365a1661fd8ca61548c28e6ed9694c
