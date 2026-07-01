const { Given, When } = require('@badeball/cypress-cucumber-preprocessor');
const AgendamentoPage = require('../../pages/AgendamentoPage');

When('eu deleto o agendamento', function () {
  AgendamentoPage.deletar(this.bookingId, this.token).then((response) => {
    this.response = response;
  });
});

Given('que o agendamento já foi deletado', function () {
  AgendamentoPage.deletar(this.bookingId, this.token);
});

When('eu tento deletar o mesmo agendamento novamente', function () {
  AgendamentoPage.deletar(this.bookingId, this.token).then((response) => {
    this.response = response;
  });
});

When('eu busco o agendamento com um token inválido', function () {
  AgendamentoPage.buscarComToken(this.bookingId, 'tokenInvalido123').then((response) => {
    this.response = response;
  });
});
