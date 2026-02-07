import '../fixtures/example.json'

describe('transferencia', () => {

    // // VARIAVEIS
    const msgErroValorMinimo = 'O valor da transferência deve ser maior ou igual a R$10,00.'
    const msgErroContaNaoEncontrada = 'Conta de origem ou destino não encontrada.'
    const msgErroAutenticacao = 'Autenticação necessária para transferências acima de R$5.000,00.'

    beforeEach(() => {
        cy.loginSucesso()
    })

    it('V01 - Efetuar transferencia em branco', () => {
        cy.clicarBotaoTransferir()
        cy.erroTransferencia(msgErroValorMinimo)

    })

    it('V02 - Validar transfencia sem dados de origem', () => {
        cy.selecionarConta('conta-destino','2', 'Maria ')
        cy.inserirValorTransferencia('10.00')
        cy.clicarBotaoTransferir()
        cy.erroTransferencia(msgErroContaNaoEncontrada)
    })

    it('V03 - Validar transfencia sem dados de destino', () => {
        cy.selecionarConta('conta-origem', '1', 'João ')
        cy.inserirValorTransferencia('10.01')
        cy.clicarBotaoTransferir()
        cy.erroTransferencia(msgErroContaNaoEncontrada)
    })

    it('V04 - Validar transferencia sem valor', () => {
        cy.selecionarConta('conta-origem', '2', 'Maria ')
        cy.selecionarConta('conta-destino', '1', 'João ')
        cy.clicarBotaoTransferir()
        cy.erroTransferencia(msgErroValorMinimo)
    })

    it('V05 - Validar transfencia com valores menores que R$ 10,00', () => {
        cy.transferirValorSemToken('1', '2', 'João ', 'Maria ', '9.99')
        cy.erroTransferencia(msgErroValorMinimo)
    })

    it('V06 - Validar transferencia com valores menores que R$ 5000,00', () => {
        cy.transferirValorSemToken('2', '1', 'Maria ', 'João ', '49.99')
        cy.successTransferencia()
    })

    it('V07 - Validar transferencia com valores maiores de R$ 5000,00 sem token', () => {
        cy.transferirValorSemToken('2', '1', 'Maria ', 'João ', '5000.01')
        cy.erroTransferencia(msgErroAutenticacao)
    })

    it('V08 - Validar transferncia com valor negativo', () => {
        cy.transferirValorSemToken('1', '2', 'João ', 'Maria ', '-0.99')
        cy.erroTransferencia(msgErroValorMinimo)
    })

})