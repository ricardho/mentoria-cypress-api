const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');
const AgendamentoPage = require('../../pages/AgendamentoPage');
const { gerarPayloadCadastro } = require('../../utils/gera_dados');

Given('que gero um payload válido de agendamento', function () {
  this.payload = gerarPayloadCadastro();
});

When('eu cadastro o agendamento', function () {
  AgendamentoPage.cadastrar(this.payload).then((response) => {
    this.response = response;
  });
});

When('eu cadastro um agendamento com payload inválido', function () {
  cy.fixture('agendamento_nome_sem_aspas.txt').then((payloadInvalido) => {
    AgendamentoPage.cadastrarInvalido(payloadInvalido).then((response) => {
      this.response = response;
    });
  });
});

Then('o agendamento deve ser criado com os dados enviados', function () {
  expect(this.response.body.bookingid).to.be.a('number');
  expect(this.response.body.bookingid).to.greaterThan(0);
  expect(this.response.body.booking.firstname).to.equal(this.payload.firstname);
  expect(this.response.body.booking.lastname).to.equal(this.payload.lastname);
});
