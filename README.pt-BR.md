# Mentoria Cypress API

[English](README.md) | **Português**

Suíte de testes de API construída com **Cypress**, **Cucumber (Gherkin)** e arquitetura de **Page Objects**, cobrindo o CRUD de agendamentos (bookings) da API pública [restful-booker](https://restful-booker.herokuapp.com).

## Stack

- [Cypress](https://www.cypress.io/)
- [@badeball/cypress-cucumber-preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor) — suporte a `.feature` (Gherkin)
- [@bahmutov/cypress-esbuild-preprocessor](https://github.com/bahmutov/cypress-esbuild-preprocessor) — bundling dos steps
- [@faker-js/faker](https://fakerjs.dev/) — geração de massa de dados

## Estrutura do projeto

```
cypress/
├── e2e/
│   └── features/
│       └── agendamento/
│           ├── cadastrar_agendamento.feature
│           ├── buscar_agendamento.feature
│           ├── alterar_agendamento.feature
│           └── deletar_agendamento.feature
├── support/
│   ├── pages/                     # Page Objects (encapsulam as chamadas HTTP por recurso)
│   │   ├── AuthPage.js
│   │   └── AgendamentoPage.js
│   ├── step_definitions/
│   │   ├── common.steps.js        # steps compartilhados (login, cadastro, validação de status)
│   │   └── agendamento/           # steps específicos de cada fluxo
│   ├── utils/
│   │   └── gera_dados.js          # geração de payloads com Faker
│   ├── commands.js
│   └── e2e.js
└── fixtures/
    └── agendamento_nome_sem_aspas.txt
```

## Arquitetura de Page Objects

Como se trata de testes de API (sem DOM), os Page Objects encapsulam as requisições HTTP por recurso em vez de elementos de tela:

- `AuthPage` → autenticação (`/auth`)
- `AgendamentoPage` → CRUD de agendamentos (`/booking`)

Os step definitions chamam esses objetos, mantendo os arquivos `.feature` e os steps livres de detalhes de implementação da API.

## Como rodar

Instalar as dependências:

```bash
npm install
```

Rodar os testes em modo headless:

```bash
npm test
```

Abrir o Cypress em modo interativo:

```bash
npm run cy:open
```

## Pipeline (CI)

O workflow [`.github/workflows/cypress.yml`](.github/workflows/cypress.yml) executa a suíte automaticamente em pushes e pull requests para `main`/`master`, publicando screenshots (em falha) e vídeos como artefatos.

## Cenários cobertos

- **Cadastrar agendamento**: sucesso e payload inválido
- **Buscar agendamento**: sucesso e agendamento inexistente
- **Alterar agendamento**: atualização completa dos dados
- **Deletar agendamento**: sucesso, exclusão duplicada e consulta com token inválido
