# language: pt
Funcionalidade: Cadastrar agendamento
  Como cliente da API de bookings
  Eu quero cadastrar um agendamento
  Para reservar um período de estadia

  Contexto:
    Dado que gero um payload válido de agendamento

  Cenário: Cadastrar agendamento com sucesso
    Quando eu cadastro o agendamento
    Então o status da resposta deve ser 200
    E o agendamento deve ser criado com os dados enviados

  Cenário: Cadastrar agendamento com payload inválido
    Quando eu cadastro um agendamento com payload inválido
    Então o status da resposta não deve ser 200
