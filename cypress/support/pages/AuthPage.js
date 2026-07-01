class AuthPage {

  login(username, password) {
    return cy.request({
      method: 'POST',
      url: `${Cypress.config('baseUrl')}/auth`,
      body: { username, password },
    });
  }

}

module.exports = new AuthPage();
