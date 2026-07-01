class AgendamentoPage {

  cadastrar(payload) {
    return cy.request({
      method: 'POST',
      url: `${Cypress.config('baseUrl')}/booking`,
      body: payload,
    });
  }

  cadastrarInvalido(payloadInvalido) {
    return cy.request({
      method: 'POST',
      url: `${Cypress.config('baseUrl')}/booking`,
      body: payloadInvalido,
      failOnStatusCode: false,
    });
  }

  buscar(id) {
    return cy.request({
      method: 'GET',
      url: `${Cypress.config('baseUrl')}/booking/${id}`,
      failOnStatusCode: false,
    });
  }

  buscarComToken(id, token) {
    return cy.request({
      method: 'GET',
      url: `${Cypress.config('baseUrl')}/booking/${id}`,
      failOnStatusCode: false,
      headers: { Cookie: `token=${token}` },
    });
  }

  atualizar(id, payload, token) {
    return cy.request({
      method: 'PUT',
      url: `${Cypress.config('baseUrl')}/booking/${id}`,
      body: payload,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Cookie': `token=${token}`,
      },
    });
  }

  deletar(id, token) {
    return cy.request({
      method: 'DELETE',
      url: `${Cypress.config('baseUrl')}/booking/${id}`,
      failOnStatusCode: false,
      headers: { Cookie: `token=${token}` },
    });
  }

}

module.exports = new AgendamentoPage();
