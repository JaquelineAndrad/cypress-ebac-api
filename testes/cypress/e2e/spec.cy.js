describe('API de livros', () => {
  it('deve retornar a lista de livros com status 200', () => {
    cy.request({
      method: 'GET',
      url: 'http://localhost:3000/api/books'
    }).then((response) => {
      // valida se a resposta voltou com sucesso
      expect(response.status).to.eq(200)

      // valida se o corpo existe
      expect(response.body).to.not.be.empty

    
    })
  })
})