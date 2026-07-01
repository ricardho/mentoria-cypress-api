# language: pt
Funcionalidade: Buscar agendamento
  Como cliente da API de bookings
  Eu quero consultar um agendamento existente
  Para confirmar os dados de uma reserva

  Cenário: Buscar agendamento com sucesso
    Dado um agendamento foi cadastrado
    Quando eu busco o agendamento pelo id cadastrado
    Então o status da resposta deve ser 200
    E os dados retornados devem ser iguais aos cadastrados

  Cenário: Buscar agendamento inexistente
    Quando eu busco o agendamento com id "xpto"
    Então o status da resposta deve ser 404
