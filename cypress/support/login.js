
Cypress.Commands.add('verificaTexto', (css, text) => {
    cy.get(css).should('have.visible').contains(text)
})

Cypress.Commands.add('naoPreencheDados', (css, dados, text) => {
    cy.get(css).type(dados).clear().should('have.value', text)
})

Cypress.Commands.add('preencherDados', (css, text) => {
    cy.get(css).type(text).should('have.value', text)
})

Cypress.Commands.add('clicarBotao', (css) => {
    cy.get(css).should('be.visible').click()
})

Cypress.Commands.add('loginSucesso', () => {
    cy.fixture('login').then(login => {
        cy.visit(Cypress.env('URL'))
        cy.title('Banco')
        // cy.preencherDados('#username', user, user)
        // cy.preencherDados('#senha', pass, pass)
        cy.preencherDados('#username', login.valido.user, login.valido.user)
        cy.preencherDados('#senha', login.valido.pass, login.valido.pass)
        cy.clicarBotao('button[onclick="login()"]')
        cy.verificaTexto('h4', 'Realizar Transferência')
    })
})

