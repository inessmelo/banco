describe('transferencia', () => {

    beforeEach(() => {
        cy.loginSucesso('ines.melo', '123456')
    })

    it('Validar dados em branco', () => {
        //Selecionando uma opção no campo Conta Origem
        cy.get('label[for=conta-origem]').should('be.visible').parent().click()
        cy.get('.select-wrapper > ul > li').contains('João').should('be.visible').click()
        





        // cy.get('.select-wrapper').eq(0).should('be.visible').click()
        // cy.get('span').contains('João').should('be.visible').click()
        // cy.get('.select-dropdown').eq(0).should('be.value', 'João da Silva com saldo de R$ 15000.00 (Ativa)')

        //Selecionando uma opção no campo Conta Destino
        //cy.get('label[for=conta-destino]').should('be.visible').parent()







        //cy.get(':nth-child(3) > .select-wrapper > .dropdown-trigger').should('be.visible').click()
        //cy.get('.select-wrapper').eq(1).should('be.visible').click()
        //cy.get('.select-dropdown').select('Maria').should('be.visible').click()
       // cy.get(':nth-child(3) > .select-wrapper > .dropdown-trigger').should('be.value', 'Maria de Souza com saldo de R$ 2500.00 (Ativa)')
    })

})

//cy.get(':nth-child(3) > .select-wrapper > .dropdown-trigger')
//cy.get('#select-options-d83473be-e139-dc14-af78-2c818c3930502 > span')