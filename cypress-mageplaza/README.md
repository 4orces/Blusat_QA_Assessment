# Mageplaza Cypress API Tests

API automation tests for registration and login on the Mageplaza demo store.

## Setup

```bash
npm install
```

## Run Tests

```bash
npm run cy:run
```

Run one file:

```bash
npm run cy:run:registration
npm run cy:run:login
```

## Test Cases

- Registration with valid data
- Registration with duplicate data
- Login with valid credentials
- Login with invalid credentials
