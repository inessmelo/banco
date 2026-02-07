

Cypress.Commands.add('selecionarConta', (css, option, conta) => {
    cy.get(`label[for=${css}]`).should('be.visible').parent().click()
    cy.get(`select#${css}`, { timeout: 1000 }).select(option, { force: true }).should('contain', conta)
})

Cypress.Commands.add('inserirValorTransferencia', (valor) => {
    cy.get('#valor').should('be.visible').type(valor).should('have.value', valor)
})

Cypress.Commands.add('clicarBotaoTransferir', () => {
    cy.get('button').contains('Transferir').should('be.visible').click()
})

Cypress.Commands.add('erroTransferencia', (erro) => {
    cy.get('#toast-container').children('.red').should('have.text', erro)
})

Cypress.Commands.add('successTransferencia', () => {
    cy.get('#toast-container').children('.green').should('have.text', 'Transferência realizada!')
})

Cypress.Commands.add('transferirValorSemToken', (optionOrigem, optionDestino, contaOrigem, contaDestino, valor) => {
    cy.selecionarConta('conta-origem', optionOrigem, contaOrigem)
    cy.selecionarConta('conta-destino', optionDestino, contaDestino)
    cy.inserirValorTransferencia(valor)
    cy.clicarBotaoTransferir()
})