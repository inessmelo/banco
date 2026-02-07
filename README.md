
# 📌 Sistema Bancário

Projeto de automação de testes end-to-end desenvolvido com Cypress para validação de regras de negócio de um sistema bancário simples utilizado para fins educacionais.

O sistema deve ser executado localmente e depende de dados cadastrados manualmente no banco MySQL.




### 🎯 Objetivo

- Garantir a qualidade das principais funcionalidades do sistema:
- Login de usuário
- Transferência bancária
- Validação de regras de autenticação por valor de transferência
- A automação valida fluxos positivos e regras críticas de negócio.  




### 🏦 Regras de Negócio Validadas

| Regra                     | Descrição                                                     |
| ------------------------- | ------------------------------------------------------------- |
| Valor mínimo              | Não é permitido transferir valores menores que **R$ 10,00**   |
| Transferência comum       | Valores até **R$ 5.000,00** não exigem token                  |
| Transferência autenticada | Valores acima de **R$ 5.000,00** exigem token de autenticação |




### 🧪 Cenários Automatizados
- Login
    - Login com credenciais válidas e inválidas
    - Validação de autenticação do usuário
- Transferência
    - Transferência válida abaixo de R$ 5.000
    - Transferência válida acima de R$ 5.000 com token
    - Validação de regras de valor mínimo



### 🛠️Tecnologias Utilizadas

- Cypress
- Cypress Mochawesome Reporter
- JavaScript
- MySQ
- GitHub Actions (em configuração)


### 📂 Estrutura do Projeto
  
cypress/   
 ├── e2e/   
 │   ├── login.cy.js   
 │   └── transferencia.cy.js   
 │   
 ├── fixtures/    
 │   └── login.json   
 │   └── example.json   
 │   
 ├── support/   
 │   ├── commands.js   
 │   └── e2e.js    
 │   ├── login.js    
 │   └── transferencia.js    


<br>

### Padrões utilizados

- Commands customizados
- Fixtures para massa de dados
- Separação por funcionalidade
- Reutilização de código



### 🗄️ Pré-requisitos

Antes de executar os testes:

1. Subir o sistema localmente   
2. Criar manualmente um usuário no banco MySQL    
3. Atualizar os dados no arquivo:  `cypress/fixtures/login.json`



### ▶️ Como Executar o Projeto

1. Instalar dependências: `npm install`    
2. Abrir interface do Cypress:  `npx cypress open`    
3. Executar em modo headless:  `npx cypress run`    

### 📊 Relatório de Execução

Após a execução será gerado o relatório Mochawesome.    
Abrir relatório:  `cypress/reports/mochawesome/index.html`



### 🚧 Integração Contínua

O projeto possui configuração de CI/CD utilizando GitHub Actions (em evolução).

### 👩‍💻 Autor

Projeto desenvolvido para fins de estudo e prática de automação de testes com Cypress.



### 👩 Contatos
 
<div style="display: inline">
<a href="https://www.linkedin.com/in/qa-inesmelo/">
  <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" />
</a>     
      
   
