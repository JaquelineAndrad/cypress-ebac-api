/// <reference types="cypress" />
let token ="Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJhZG1pbkBiaWJsaW90ZWNhLmNvbSIsImlzQWRtaW4iOnRydWUsImlhdCI6MTc3MzU5MDQzNCwiZXhwIjoxNzczNjE5MjM0fQ.LyyVf_JNhmYgZp1bN79ttdTsp_cZV5dwUUo6L-356bg"

describe(' Teste de api - Gestão de usuários ', () => {

    it('Deve listar usuários com suvesso ', () => {
     cy.api({
      method: 'GET',
      url: 'users',
      headers: {
        Authorization: token
      }
    }).should((response) => {
      // valida se o status HTTP da resposta foi 200
      // 200 significa que a requisição deu certo
      expect(response.status).to.equal(200)
      // valida se o corpo da resposta não veio vazio
      // ou seja: a API respondeu com algum conteúdo
      expect(response.body).to.not.be.empty
      // ESTE TRECHO DEPENDE DO FORMATO DA SUA RESPOSTA
      // Se a API retorna uma lista direto, como:
      // [
      //   { "id": 1, "nome": "Jaque" }
      // ]
      // então faz sentido validar assim:
      expect(response.body.users).to.be.an('array') // verifica se é uma lista
      
       // valida se a requisição deu certo
      expect(response.status).to.equal(200)
      // valida se o primeiro usuário da lista tem as propriedades esperadas
      expect(response.body.users[0]).to.have.property('id')
      expect(response.body.users[0]).to.have.property('name')
      expect(response.body.users[0]).to.have.property('email')
      })
    })
  it('Deve listar um usuário com sucesso buscando por ID', () => {
     cy.api({
      method: 'GET',
      url: 'users/2',
      headers: {
      Authorization: token
     }
    }).should((response) => {
    expect(response.status).to.equal(200)

  })

})

it('Deve listar usuário com sucesso usando filtro - parâmetros', () => {
  cy.api({
    method: 'GET',
    url: 'users', 
    headers: {
    Authorization: token
    },
    // qs significa "query string"
    // são parâmetros que vão na URL
    // exemplo final da URL:
    // users?page=1&limit=20&search=Usuário
    qs: {
      page: 1,               // página da listagem
      limit: 20,             // quantidade de resultados por página
      search: 'Usuário'      // filtro de busca
    }

  })
  .should((response) => {
    expect(response.status).to.equal(200)
  })

})
 

})

describe('POST - Teste de API - Gestão de Usuários', () => {

  it('Deve cadastrar um usuário com sucesso', () => {
    cy.api({
      method: 'POST',
      url: 'users',
      body: {
        name: "Maria Santos",
        email: "jaue@email.com",
        password: "senha123"
      }

    }).should((response) => {
      // verifica se o usuário foi criado com sucesso
      expect(response.status).to.equal(201)
     
    })

  })

})

describe('POST - Teste de API - Gestão de Usuários', () => {

  it('Deve cadastrar um usuário com sucesso', () => {
    // cenário deixado vazio no slide
  })

  it.only('Deve validar usuário com email inválido', () => {

    cy.api({
      method: 'POST',
      url: 'users',

      body: {
        name: "Maris Gyn",
        email: "fabiANAemail.com",   // email inválido (sem @)
        password: "senha123"
      },

      // impede o Cypress de quebrar o teste automaticamente
      // quando o status não é 2xx
      failOnStatusCode: false

    }).should((response) => {

      // valida que a API respondeu erro de requisição
      expect(response.status).to.equal(400)

      // valida a mensagem retornada pela API
      expect(response.body.message).to.equal('Formato de email inválido.')

    })

  })

})