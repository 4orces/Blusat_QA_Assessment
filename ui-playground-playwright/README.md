# UI Testing Playground - Playwright TypeScript BDD Framework

This framework automates selected functionalities on http://www.uitestingplayground.com using:

- Playwright
- TypeScript
- Cucumber BDD
- Page Object Model
- GitHub Actions CI/CD

## Covered Features

- Client Side Delay
- Dynamic Table
- Sample App
- Shadow DOM
- Alerts
- File Upload

## Setup

```bash
npm install
npx playwright install --with-deps
```

## Run Tests

```bash
npm test
```

## Run Tests in Headed Mode

```bash
npm run test:headed
```

## Type Check

```bash
npm run type-check
```

## Reports

After running tests, open:

```text
reports/cucumber-report.html
```

## Framework Design

The framework follows Page Object Model. Each page under test has its own class in `src/pages`, while BDD scenarios are written in `features/ui-playground.feature`. Step definitions are located in `src/steps`.

## CI/CD

GitHub Actions runs the framework on every push and pull request to the `main` branch.
