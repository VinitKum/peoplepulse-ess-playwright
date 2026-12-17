
# PeoplePulse ESS – Playwright Automation

[![Playwright Regression](https://github.com/VinitKum/peoplepulse-ess-playwright/actions/workflows/ess-playwright.yml/badge.svg?branch=main)](https://github.com/VinitKum/peoplepulse-ess-playwright/actions/workflows/ess-playwright.yml)

# Playwright + TypeScript Interview Framework

A practical starter framework for learning and interview preparation. It includes UI tests, API tests, Page Object Model, custom fixtures, JSON test data, multi-browser configuration, failure artifacts, and HTML reporting.

## Prerequisites

- Node.js LTS (use a currently supported LTS release)
- VS Code or another TypeScript-capable editor
- Internet access for the sample demo UI and API

## Setup

```bash
npm install
npx playwright install
```

Optional: copy `.env.example` to `.env` and edit the URLs. Never commit real credentials or secrets.

## Run tests

```bash
# TypeScript type check
npm run typecheck

# All UI and API tests across configured browsers
npm test

# UI only / API only
npm run test:ui
npm run test:api

# One browser
npm run test:chromium

# Show browser while running
npm run test:headed

# Debug interactively
npm run test:debug

# Open the latest HTML report after a run
npm run report
```

The first run requires network access to the public demo services. The sample API uses JSONPlaceholder, whose POST endpoint simulates creation rather than permanently saving data. External demo sites can change or be temporarily unavailable.

## Where to look

- `playwright.config.ts`: projects, retries, timeouts, artifacts, reporters, parallelism.
- `pages/`: Page Object Model classes; locators and user-facing actions live here.
- `fixtures/test-fixtures.ts`: typed custom fixtures that construct page objects.
- `tests/ui/`: browser UI scenarios.
- `tests/api/`: API checks using Playwright's `request` fixture.
- `test-data/users.json`: example data separated from test logic.
- `utils/env.ts`: environment configuration helper.

## Wait strategy

Prefer Playwright's locator actions and web-first assertions:

```ts
await page.getByRole('button', { name: 'Login' }).click();
await expect(page.getByText('Products', { exact: true })).toBeVisible();
```

Playwright auto-waits for actionability before actions such as `click()` and retries web-first assertions until they pass or time out. Avoid fixed sleeps like `page.waitForTimeout(5000)` as a default. Use explicit waits only for a specific observable condition, such as `page.waitForResponse(...)` when the response itself matters.

## Understanding reports

- Terminal output lists passed, failed, skipped, and retried tests.
- HTML report is written to `playwright-report/`.
- Screenshots, videos, and traces for failures are stored under `test-results/` according to the configured retention settings.
- After a run, use `npm run report` to open the HTML report.

## Interview progression

1. Beginner: TypeScript basics, browser/page/context, locators, actions, assertions, auto-waiting.
2. Intermediate: POM, fixtures, hooks, data-driven tests, config, isolation, parallelism, retries.
3. Advanced: API tests, auth state, network mocking, cross-browser testing, CI/CD, artifacts, design trade-offs.

## Important limitations

This is an educational, interview-ready starter—not a claim that it is production-certified for every application. Before using it for a real product, add application-specific selectors, secrets management, test environment ownership, schema/database checks as required, and CI policies. Sample UI/API services are external dependencies.


# TypeScript Learning Commands

## 1. Run Individual TypeScript Programs

Run any learning file using:

```bash
npm run learn -- .\Learning\01-variables.ts
```

Examples:

```bash
npm run learn -- .\Learning\02-functions.ts

npm run learn -- .\Learning\03-function-types.ts

npm run learn -- .\Learning\04-arrays-objects.ts
```

## 2. TypeScript Type Checking

Check TypeScript errors across the project:

```bash
npm run typecheck
```

Note: This command checks types without generating JavaScript files.

## 3. Run Playwright Tests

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

## 4. View HTML Test Report

```bash
npm run report
```