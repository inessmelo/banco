describe('transferencia', () => {

    beforeEach(() => {
        cy.preencherDados('#username', 'ines.melo', 'ines.melo')
        cy.preencherDados('#senha', '123456', '123456')
        cy.clicarBotao('button[onclick="login()"]')
        cy.verificaTexto('h4', 'Realizar Transferência')
    })

    it('', () => {
        
    })

})