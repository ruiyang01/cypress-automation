# Cypress Test Automation

Automated testing suite for Parabank banking application using Cypress and Page Object Model.

## Test Structure

- **Authentication Tests** (`user-auth.cy.ts`) - User registration and login
- **Account Operations** (`account-operations.cy.ts`) - Account creation and management  
- **Money Transfer** (`money-transfer.cy.ts`) - Fund transfers between accounts

## Setup

Install dependencies:
   ```bash
   npm install
   ```

## Running Tests

```bash
# All tests
npm test

# Specific test suites
npm run test:auth
npm run test:accounts  
npm run test:transfer

# Interactive mode
npm run cypress:open
```

## CI/CD

Tests run automatically on:
- Push to `main` or `develop` branches
- Pull requests to `main`


## Architecture

- **Page Object Model** - Maintainable test structure
- **BaseTest class** - Shared test utilities
- **TypeScript** - Type safety and IDE support
