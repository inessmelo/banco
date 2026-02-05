
Cypress.Commands.add('verificaTexto', (css, text) => {
    cy.get(css).should('be.visible').contains(text)
})

Cypress.Commands.add('naoPreencheDados', (css, dados, text) => {
    cy.get(css).type(dados).clear()
    cy.contains('be.value', text)
})

Cypress.Commands.add('preencherDados', (css, text) => {
    cy.get(css).type(text).should('be.value', text)
})

Cypress.Commands.add('clicarBotao', (css) => {
    cy.get(css).should('be.visible').click()
})

Cypress.Commands.add('loginSucesso', () => {
    cy.fixture('login').then(login => {
        cy.preecherDados('login.valido.user)')
    })
})