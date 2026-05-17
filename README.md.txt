# QA Automation Assessment

## Overview

This repository contains:

- Cypress API automation tests
- Playwright UI automation framework

---

# Repository Structure

```text
qa-automation-assessment/
├── cypress-mageplaza/
├── ui-playground-playwright/
└── README.md
```

---

# Cypress API Automation

## Location

```text
/cypress-mageplaza
```

## Test Site

```text
https://osc-ultimate-demo.mageplaza.com/
```

## Covered Scenarios

- Registration with valid data
- Registration with duplicate data
- Login with valid credentials
- Login with invalid credentials

---

# Running Cypress Tests

## Navigate to Cypress project

```bash
cd cypress-mageplaza
```

## Install dependencies

```bash
npm install
```

## Run Cypress tests

```bash
npm run cy:run
```

## Open Cypress Test Runner

```bash
npm run cy:open
```

---

# Playwright UI Automation

## Location

```text
/ui-playground-playwright
```

## Test Site

```text
http://www.uitestingplayground.com/
```

## Covered Functionalities

- Client Side Delay
- Dynamic Table
- Sample App
- Shadow DOM
- Alerts
- File Upload

---

# Running Playwright Tests

## Navigate to Playwright project

```bash
cd ui-playground-playwright
```

## Install dependencies

```bash
npm install
```

## Install Playwright browsers

```bash
npx playwright install
```

## Run Playwright tests

```bash
npm test
```

---

# Prerequisites

Ensure the following are installed:

- Node.js
- npm
- Git
- Chrome browser

---

# Notes

- Tests were executed successfully locally.
- Dynamic test data was used where necessary.
- Page Object Model and BDD were implemented in the Playwright framework.
- API automation focused on backend endpoint validation.

---

# Blockers

- No major blockers encountered.
- Minor delays may occur due to demo site response time.

---

# Test Case Report

The functional test case report is included in this repository and attached separately during submission.