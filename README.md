# QA Automation Assessment

## Overview

This repository contains the full submission for a QA Automation Assessment, consisting of two automation projects.

| Project | Framework | Test Site |
|---|---|---|
| `cypress-mageplaza` | Cypress 14 | https://osc-ultimate-demo.mageplaza.com |
| `ui-playground-playwright` | Playwright + BDD (Cucumber) | http://www.uitestingplayground.com |

---

## Repository Structure

```text
Blusat_QA_Assessment/
├── cypress-mageplaza/          # Cypress API automation – Registration & Login
├── ui-playground-playwright/   # Playwright BDD UI automation – UI Playground
└── README.md                   # This file
```

---

## Prerequisites

Ensure the following are installed on your machine before running either project:

| Tool | Minimum Version | Download |
|---|---|---|
| Node.js | v18 or higher | https://nodejs.org |
| npm | v9 or higher | Included with Node.js |
| Git | Any recent version | https://git-scm.com |
| Chrome | Latest stable | https://www.google.com/chrome |

To verify your installations:
```bash
node --version
npm --version
git --version
```

---

## Project 1 – Cypress API Automation (Registration & Login)

### Location
```
/cypress-mageplaza
```

### Test Site
```
https://osc-ultimate-demo.mageplaza.com
```

### What is tested

This project tests the **Magento REST API** endpoints for customer registration and login using Cypress. The four covered scenarios are:

| # | Scenario | Endpoint | Expected Status |
|---|---|---|---|
| 1 | Registration with valid data | `POST /rest/V1/customers` | 200 – customer object returned |
| 2 | Registration with duplicate email | `POST /rest/V1/customers` | 400/409 – error returned |
| 3 | Login with valid credentials | `POST /rest/V1/integration/customer/token` | 200 – auth token returned |
| 4 | Login with invalid credentials | `POST /rest/V1/integration/customer/token` | 401 – unauthorised |

### How to run

```bash
# Step 1 – Navigate to the project folder
cd cypress-mageplaza

# Step 2 – Install dependencies
npm install

# Step 3a – Run tests headlessly (CI mode)
npm run cy:run

# Step 3b – Open the interactive Test Runner
npm run cy:open
```

---

## Project 2 – Playwright UI Automation (UI Playground)

### Location
```
/ui-playground-playwright
```

### Test Site
```
http://www.uitestingplayground.com
```

### What is tested

This project automates UI interactions on the UI Testing Playground using **Playwright** with a **BDD (Behaviour-Driven Development)** approach via Cucumber, and follows the **Page Object Model (POM)** design pattern.

| # | Functionality |
|---|---|
| 1 | Client Side Delay |
| 2 | Dynamic Table |
| 3 | Sample App |
| 4 | Shadow DOM |
| 5 | Alerts |
| 6 | File Upload |

### How to run

```bash
# Step 1 – Navigate to the project folder
cd ui-playground-playwright

# Step 2 – Install dependencies
npm install

# Step 3 – Install Playwright browsers
npx playwright install

# Step 4 – Run all tests
npm test
```

---

## Notes

- All tests were written and executed successfully in a local environment.
- Dynamic test data (e.g. unique email addresses using timestamps) was used in the Cypress project to avoid duplicate-data conflicts across runs.
- The Playwright project follows the **Page Object Model (POM)** pattern for maintainability and the **BDD** approach for readability.
- API automation is focused on backend endpoint validation (request/response contracts, status codes, and error handling).

---

## Blockers

### Cypress – Mageplaza REST API Blocked by Cloudflare (403 Forbidden)

During execution against the live demo site, all requests to the Magento REST API (`/rest/V1/*`) returned **403 Forbidden**. Investigation confirmed the root cause is **Cloudflare's bot protection**, which intercepts and blocks automated HTTP requests before they reach the Magento backend.


- `test-case-report.xlsx` — included in this repository
- Also attached separately to the assessment submission email
