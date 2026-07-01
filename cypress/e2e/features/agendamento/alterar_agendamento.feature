# language: pt
Funcionalidade: Alterar agendamento
  Como cliente da API de bookings
  Eu quero atualizar os dados de um agendamento
  Para corrigir ou modificar uma reserva já existente

  Contexto:
    Dado que eu realizo login com "admin" e "password123"
    E um agendamento foi cadastrado

  Cenário: Alterar agendamento com sucesso
    Quando eu atualizo o agendamento com novos dados
    Então o status da resposta deve ser 200
    E os dados do agendamento devem ser atualizados corretamente
