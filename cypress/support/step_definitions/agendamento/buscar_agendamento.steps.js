const { When, Then } = require('@badeball/cypress-cucumber-preprocessor');
const AgendamentoPage = require('../../pages/AgendamentoPage');

When('eu busco o agendamento pelo id cadastrado', function () {
  AgendamentoPage.buscar(this.bookingId).then((response) => {
    this.response = response;
  });
});

When('eu busco o agendamento com id {string}', function (id) {
  AgendamentoPage.buscar(id).then((response) => {
    this.response = response;
  });
});

Then('os dados retornados devem ser iguais aos cadastrados', function () {
  expect(this.response.body.firstname).to.equal(this.payload.firstname);
  expect(this.response.body.lastname).to.equal(this.payload.lastname);
  expect(this.response.body.totalprice).to.equal(this.payload.totalprice);
});
