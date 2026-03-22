/// <reference types="cypress" />

let token 
beforeEach(() => {cy.geratoken("admin@biblioteca.com","admin123").then(tkn => {
          token = tkn 
        })
  
});

describe('GET Teste de api - Gestão de usuários ', () => {

    it('Deve listar usuários com suCesso ', () => {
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
        name: "Mauiia Santos",
        email: "jae@email.com",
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
    
  })

  it('Deve validar usuário com email inválido', () => {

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

describe('PUT -  Teste de api  - Gestão de usuários ', () => {
  it(' Deve atualizar um usuário com sucesso', () => {
    cy.api({
      method: 'PUT',
      url: 'users/3',
      body: {
        
           name:"Jhonatan S. P.",
           email: "jhon.novo@email.com",
           password: "novaSenha123"
             
      }
    }).should(response => {
        expect(response.status).to.equal(200)
        expect(response.body.mensage).to.equal("Usuário atualizado com sucesso.")
    })
    
  it.only('Deve atualizar um usuário com sucesso de forma dinâmica', () => {
  const email = `Jhonatan${Date.now()}@mail.com`

  cy.cadastrarUsuario('Jhon P', email, 'senha1111').then((userId) => {
    cy.log(userId)
  })
})
  });


  describe('Deve - Teste de Api - Gestão de Usuários', () => {
    it('Deve excluir um usuário com sucesso ', () => {
      cy.api({
        method:'DELETE',
        URL:'users/32',
        headers:{'Authorization':token}
      }).should ( response =>{
        expect(response.status).to.equal(200)
        expect(response.body.message).to.equal('Usuário removido com sucesso.')
      })

      it.only('Deve atualizar um usuário com sucessso de forma dinamica ', () => {
        const email = `Jhonatan${Date.now()}@mail.com`

         cy.cadastrarUsuario('Jhon P', email, 'senha1111').then((userId) => {
         cy.log(userId)
      });
      
    });
  });
}); })