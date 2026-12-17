# PeoplePulse ESS – Playwright Automation

[![Playwright Regression](https://github.com/VinitKum/peoplepulse-ess-playwright/actions/workflows/ess-playwright.yml/badge.svg?branch=main)](https://github.com/VinitKum/peoplepulse-ess-playwright/actions/workflows/ess-playwright.yml)

An end-to-end QA automation project built with **Playwright, TypeScript, React, Node.js, Express and SQLite**.

The project demonstrates UI automation, API testing, database validation, business workflow testing and Continuous Integration using GitHub Actions.

## 1. Project Overview

PeoplePulse is an Employee Self-Service (ESS) training application.

The application and automation framework are maintained in two separate GitHub repositories:

| Repository | Purpose |
|---|---|
| [PeoplePulse ESS Portal](https://github.com/VinitKum/peoplepulse-ess-portal) | Application Under Test (AUT) |
| [PeoplePulse Playwright Automation](https://github.com/VinitKum/peoplepulse-ess-playwright) | Automation framework |

## 2. Technology Stack

**Application Under Test**
- React and TypeScript
- Node.js and Express
- SQLite
- JWT-based authentication

**Automation Framework**
- Playwright Test
- TypeScript
- Page Object Model (POM)
- Playwright API testing
- better-sqlite3 for database validation
- dotenv for environment configuration
- Playwright HTML reporting

**CI/CD**
- Git and GitHub
- GitHub Actions
- GitHub-hosted Ubuntu runner
- Chromium browser execution

## 3. Project Architecture

```text
PeoplePulse ESS Application
│
├── React Frontend
│   └── http://localhost:5173
│
├── Express Backend
│   └── http://localhost:4000
│
└── SQLite Database
    └── server/data/ess.db

            │
            │ Browser and HTTP interactions
            ▼

Playwright Automation Framework
│
├── pages/
├── fixtures/
├── tests/
│   ├── ui/
│   └── api/
├── test-data/
└── utils/
    └── database.ts

            │
            ▼

GitHub Actions
│
├── Checkout both repositories
├── Install dependencies
├── Start ESS application
├── Execute Playwright tests
└── Upload HTML report
```

## 4. Automation Coverage

### UI Testing

- Employee login with valid credentials.
- Login failure with invalid password.
- Empty credential validation.
- Invalid email format validation.
- Leave application.
- Employee/Admin leave approval workflow.
- Verification of updated leave status.

### API Testing

- Backend health check.
- Employee leave creation.
- Retrieval of leave requests.
- Mandatory field validation.
- Invalid date range validation.
- Unauthenticated request rejection.
- Employee authorization checks.
- Admin leave approval.
- Role-specific response validation.

### Database Testing

Database validation is performed using TypeScript and `better-sqlite3`.

The framework verifies persisted data against expected application behaviour, including:

- Employee ID.
- Leave type.
- Start and end dates.
- Leave reason.
- Approval status.

### End-to-End Business Scenario: Leave Approval

1. Employee logs in.
2. Employee applies for leave.
3. The request is initially marked as PENDING.
4. Admin logs in using an independent browser context.
5. Admin approves the request.
6. Employee verifies the updated APPROVED status.
7. SQLite confirms that the same request is persisted as APPROVED.

This scenario validates the business flow across UI, application services and database persistence.

## 5. Framework Structure

```text
playwright-typescript-framework/
│
├── .github/
│   └── workflows/
│       └── ess-playwright.yml
│
├── fixtures/
│   └── BaseTest.ts
│
├── Learning/
│   ├── SauceDemo/
│   └── TypeScript learning exercises
│
├── pages/
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── DashboardPage.ts
│   ├── LeavePage.ts
│   └── AdminLeavePage.ts
│
├── tests/
│   ├── api/
│   │   ├── ess-health.spec.ts
│   │   └── ess-leaves-api.spec.ts
│   │
│   └── ui/
│       ├── ess-login.spec.ts
│       ├── ess-leave.spec.ts
│       └── ess-leave-approval.spec.ts
│
├── test-data/
│   └── credentials.ts
│
├── utils/
│   ├── database.ts
│   └── env.ts
│
├── .env.example
├── playwright.config.ts
├── package.json
└── README.md
```

The Learning directory contains separate TypeScript exercises and SauceDemo practice examples. These are not part of the active ESS regression suite.

## 6. Prerequisites

- Node.js 22
- npm
- Git
- VS Code or another TypeScript-capable editor
- GitHub account

## 7. Local Setup

The ESS application and Playwright automation framework must be cloned separately.

### Step 1: Clone both repositories

```bash
git clone https://github.com/VinitKum/peoplepulse-ess-portal.git

git clone https://github.com/VinitKum/peoplepulse-ess-playwright.git
```

### Step 2: Install ESS application dependencies

Open a terminal in the ESS application root:

```bash
npm ci --ignore-scripts
npm ci --prefix client
npm ci --prefix server
```

### Step 3: Start the ESS application

```bash
npm run dev
```

Application endpoints:

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:4000 |
| Health API | http://localhost:4000/api/health |

The backend automatically creates the SQLite database, tables and initial demo data when required.

Keep the application running during local automation execution.

### Step 4: Install automation dependencies

Open another terminal in the Playwright automation repository:

```bash
npm ci
```

Install Chromium:

```bash
npx playwright install chromium
```

### Step 5: Configure environment variables

Copy `.env.example` to `.env`.

PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure the actual local database location:

```dotenv
BASE_URL=http://localhost:5173
API_BASE_URL=http://localhost:4000
ESS_DB_PATH="D:/your-local-path/peoplepulse-ess-portal/server/data/ess.db"
```

Replace the database path with the actual location on your machine.

The `.env` file is excluded from Git. Never commit real passwords, secrets or machine-specific configuration.

## 8. Demo Credentials

| Role | Email | Password |
|---|---|---|
| Employee | david@ess.local | Employee@123 |
| Admin | admin@ess.local | Admin@123 |

These credentials are for the local training application only.

## 9. Running Tests

Run all tests:

```bash
npm test
```

Run UI tests:

```bash
npm run test:ui
```

Run API tests:

```bash
npm run test:api
```

Run Chromium tests:

```bash
npm run test:chromium
```

Run tests in headed mode:

```bash
npm run test:headed
```

Run in debug mode:

```bash
npm run test:debug
```

Run TypeScript type checking:

```bash
npm run typecheck
```

Run an individual test:

```bash
npx playwright test --grep="Employee should login successfully" --project=chromium
```

Open the latest HTML report:

```bash
npm run report
```

## 10. GitHub Actions CI/CD

The project uses GitHub Actions to execute automated regression tests on a GitHub-hosted Ubuntu runner.
- Pull requests targeting the `main` branch trigger automated regression tests.

Workflow file:

```text
.github/workflows/ess-playwright.yml
```

### Workflow triggers

- Push to the main branch.
- Pull request targeting the main branch.
- Manual execution through the GitHub Actions interface.

### Pipeline stages

1. Checkout the Playwright automation repository.
2. Checkout the ESS application repository.
3. Set up Node.js.
4. Install automation and application dependencies.
5. Build the React frontend.
6. Install Chromium and required Linux dependencies.
7. Start the ESS frontend and backend.
8. Wait for application readiness.
9. Execute the Playwright regression suite.
10. Upload the HTML report and available test artifacts.

The ESS backend creates and seeds a fresh SQLite database during the CI run.

### Test reporting

The workflow uploads an artifact named:

```text
peoplepulse-playwright-report
```

The artifact includes the Playwright HTML report and available test-results directory.

It can be downloaded from the corresponding GitHub Actions workflow run.

## 11. Latest Execution Result

The latest verified regression run during project development:

| Metric | Result |
|---|---:|
| Total tests | 15 |
| Passed | 15 |
| Failed | 0 |
| Flaky | 0 |
| Browser | Chromium |

The status badge at the top of this README displays the latest GitHub Actions workflow status.

## 12. Reporting and Failure Investigation

Playwright HTML reporting is used for analysing test execution.

Configured failure artifacts include:

- Screenshots.
- Videos.
- Execution traces.
- Test execution details.

Artifact collection and retention are controlled through the Playwright configuration and GitHub Actions workflow.

## 13. Key Framework Design Decisions

- Application and automation are maintained in separate repositories.
- Page Object Model separates page interactions from test logic.
- Employee and Admin workflows use independent browser contexts.
- Playwright's API request capability is used for HTTP testing.
- SQLite queries validate persisted application data.
- Environment variables avoid hardcoded machine-specific database paths.
- GitHub Actions executes regression tests on a clean runner.
- Local database files, dependencies and environment secrets are excluded from Git.

## 14. Project Limitations

PeoplePulse ESS is an educational QA training application, not a production HRMS.

The project demonstrates selected UI, API, database and CI/CD scenarios. It does not claim complete enterprise HRMS coverage.

The application uses simplified demo authentication and sample data. It is not designed for production security.

The active GitHub Actions workflow currently executes Chromium regression tests. Firefox and WebKit can be added as further browser projects.

---

**Project:** PeoplePulse ESS – Playwright Automation  
**Automation:** Playwright + TypeScript  
**Application:** React + Express + SQLite  
**CI/CD:** GitHub Actions  
**Reporting:** Playwright HTML Report