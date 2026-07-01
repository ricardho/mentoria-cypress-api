# language: pt
Funcionalidade: Deletar agendamento
  Como cliente da API de bookings
  Eu quero remover um agendamento
  Para cancelar uma reserva existente

  Contexto:
    Dado que eu realizo login com "admin" e "password123"
    E um agendamento foi cadastrado

  Cenário: Deletar agendamento com sucesso
    Quando eu deleto o agendamento
    Então o status da resposta deve ser 201

  Cenário: Tentar deletar um agendamento já excluído
    Dado que o agendamento já foi deletado
    Quando eu tento deletar o mesmo agendamento novamente
    Então o status da resposta deve ser 405

  Cenário: Consultar agendamento com token inválido
    Quando eu busco o agendamento com um token inválido
    Então o status da resposta deve ser 200
