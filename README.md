# Mentoria Cypress API

**English** | [Português](README.pt-BR.md)

API test suite built with **Cypress**, **Cucumber (Gherkin)** and a **Page Objects** architecture, covering the bookings CRUD (*agendamentos*) of the public [restful-booker](https://restful-booker.herokuapp.com) API.

> *Mentoria* means "mentorship": this project was built during a mentoring program. The Gherkin scenarios and step definitions are written in Portuguese.

## Stack

- [Cypress](https://www.cypress.io/)
- [@badeball/cypress-cucumber-preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor) — `.feature` (Gherkin) support
- [@bahmutov/cypress-esbuild-preprocessor](https://github.com/bahmutov/cypress-esbuild-preprocessor) — step bundling
- [@faker-js/faker](https://fakerjs.dev/) — test data generation

## Project structure

```
cypress/
├── e2e/
│   └── features/
│       └── agendamento/
│           ├── cadastrar_agendamento.feature   # create booking
│           ├── buscar_agendamento.feature      # get booking
│           ├── alterar_agendamento.feature     # update booking
│           └── deletar_agendamento.feature     # delete booking
├── support/
│   ├── pages/                     # Page Objects (wrap the HTTP calls per resource)
│   │   ├── AuthPage.js
│   │   └── AgendamentoPage.js
│   ├── step_definitions/
│   │   ├── common.steps.js        # shared steps (login, create booking, status validation)
│   │   └── agendamento/           # steps specific to each flow
│   ├── utils/
│   │   └── gera_dados.js          # payload generation with Faker
│   ├── commands.js
│   └── e2e.js
└── fixtures/
    └── agendamento_nome_sem_aspas.txt
```

## Page Objects architecture

Since these are API tests (no DOM), the Page Objects wrap the HTTP requests per resource instead of screen elements:

- `AuthPage` → authentication (`/auth`)
- `AgendamentoPage` → bookings CRUD (`/booking`)

The step definitions call these objects, keeping the `.feature` files and the steps free of API implementation details.

## How to run

Install the dependencies:

```bash
npm install
```

Run the tests in headless mode:

```bash
npm test
```

Open Cypress in interactive mode:

```bash
npm run cy:open
```

## Pipeline (CI)

The [`.github/workflows/cypress.yml`](.github/workflows/cypress.yml) workflow runs the suite automatically on pushes and pull requests to `main`/`master`, publishing screenshots (on failure) and videos as artifacts.

## Covered scenarios

- **Create booking**: success and invalid payload
- **Get booking**: success and non-existent booking
- **Update booking**: full update of the data
- **Delete booking**: success, duplicate deletion and lookup with an invalid token
