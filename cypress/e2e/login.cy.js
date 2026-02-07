describe('login', () => {

  beforeEach( () => {
    cy.visit(Cypress.env('URL'))
    cy.title('Banco')
  })

  afterEach( () => {
    cy.screenshot()
  })

  it('Validar o layout da tela de Login', () => {
    cy.verificaTexto('#logo-container', 'Banco')
    cy.verificaTexto('h4', 'Login')
    cy.verificaTexto('label[for=username]', 'Usuário')
    cy.verificaTexto('label[for=senha]', 'Senha')
    cy.verificaTexto('button', 'Entrar')
    cy.verificaTexto('.white-text', 'Sobre o Projeto')
    cy.verificaTexto('.grey-text', 'Projeto criado como base para estudos de teste de software nos treinamentos do Júlio de Lima.')
    cy.verificaTexto('.footer-copyright', 'Made by Materialize')
  })

  it('Validar acesso com dados em branco', () => {
    cy.naoPreencheDados('#username', 'ines.melo', '')
    cy.naoPreencheDados('#senha', '123456', '')
    cy.clicarBotao('button[onclick="login()"]')
    cy.verificaTexto('.toast', 'Erro no login. Tente novamente')
  })

  it('Validar acesso com usuario em branco', () =>{
    cy.naoPreencheDados('#username', 'ines.melo', '')
    cy.preencherDados('#senha', '123456', '123456')
    cy.clicarBotao('button[onclick="login()"]')
    cy.verificaTexto('.toast', 'Erro no login. Tente novamente')
  })

  it('Validar acesso com usuario invalido', () =>{
    cy.preencherDados('#username', 'inesmelo', 'inesmelo')
    cy.preencherDados('#senha', '123456', '123456')
    cy.clicarBotao('button[onclick="login()"]')
    cy.verificaTexto('.toast', 'Erro no login. Tente novamente')
  })

  it('Validar acesso com senha em branco', () =>{
    cy.preencherDados('#username', 'ines.melo', 'ines.melo')
    cy.naoPreencheDados('#senha', '123456', '')
    cy.clicarBotao('button[onclick="login()"]')
    cy.verificaTexto('.toast', 'Erro no login. Tente novamente')
  })

  it('Validar acesso com senha invalido', () =>{
    cy.preencherDados('#username', 'ines.melo', 'ines.melo')
    cy.preencherDados('#senha', '1234567', '1234567')
    cy.clicarBotao('button[onclick="login()"]')
    cy.verificaTexto('.toast', 'Erro no login. Tente novamente')
  })

  it('Validar acesso com sucesso', () =>{
    cy.preencherDados('#username', 'ines.melo', 'ines.melo')
    cy.preencherDados('#senha', '123456', '123456')
    cy.clicarBotao('button[onclick="login()"]')
    cy.verificaTexto('h4', 'Realizar Transferência')
    
  })
})