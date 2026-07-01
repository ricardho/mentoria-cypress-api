const { When, Then } = require('@badeball/cypress-cucumber-preprocessor');
const AgendamentoPage = require('../../pages/AgendamentoPage');
const { gerarPayloadCadastro } = require('../../utils/gera_dados');

When('eu atualizo o agendamento com novos dados', function () {
  this.updateData = gerarPayloadCadastro();

  AgendamentoPage.atualizar(this.bookingId, this.updateData, this.token).then((response) => {
    this.response = response;
  });
});

Then('os dados do agendamento devem ser atualizados corretamente', function () {
  expect(this.response.body.firstname).to.equal(this.updateData.firstname);
  expect(this.response.body.lastname).to.equal(this.updateData.lastname);
  expect(this.response.body.totalprice).to.equal(this.updateData.totalprice);
  expect(this.response.body.depositpaid).to.equal(this.updateData.depositpaid);
  expect(this.response.body.bookingdates.checkin).to.equal(this.updateData.bookingdates.checkin);
  expect(this.response.body.bookingdates.checkout).to.equal(this.updateData.bookingdates.checkout);
  expect(this.response.body.additionalneeds).to.equal(this.updateData.additionalneeds);
});
