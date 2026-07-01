const { Given, Then } = require('@badeball/cypress-cucumber-preprocessor');
const AuthPage = require('../pages/AuthPage');
const AgendamentoPage = require('../pages/AgendamentoPage');
const { gerarPayloadCadastro } = require('../utils/gera_dados');

Given('que eu realizo login com {string} e {string}', function (usuario, senha) {
  AuthPage.login(usuario, senha).then((response) => {
    expect(response.status).to.equal(200);
    this.token = response.body.token;
  });
});

Given('um agendamento foi cadastrado', function () {
  this.payload = gerarPayloadCadastro();

  AgendamentoPage.cadastrar(this.payload).then((response) => {
    this.bookingId = response.body.bookingid;
  });
});

Then('o status da resposta deve ser {int}', function (statusEsperado) {
  expect(this.response.status).to.equal(statusEsperado);
});

Then('o status da resposta não deve ser {int}', function (statusInesperado) {
  expect(this.response.status).to.not.equal(statusInesperado);
});
