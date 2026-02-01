# Framework Structure Guide

## Directory Organization

### `/src/pages/`
Contains all Page Object Models (POMs). Each page class represents a UI page or component.

**Rules**:
- One class per page/component
- Extend `BasePage` for common functionality
- Use meaningful locator names
- Group related locators together
- Add JSDoc comments for complex methods

**Example**:
```typescript
/**
 * Represents the Product Details Page
 */
export class ProductPage extends BasePage {
  // Locators grouped by functionality
  readonly addToCartButton: Locator;
  readonly quantityInput: Locator;
  readonly priceLabel: Locator;
}
```

### `/src/fixtures/`
Custom Playwright fixtures for dependency injection and setup/teardown.

**Use Cases**:
- Login state management
- API mocking
- Database seeding
- Custom browser contexts

### `/src/utils/`
Utility functions and helper classes.

**Contents**:
- `testData.ts` - Test data loading and generation
- `helpers.ts` - Common helper functions
- `config.ts` - Configuration management
- `apiHelpers.ts` - API request utilities

### `/src/reporters/`
Custom reporter implementations.

**Guidelines**:
- Implement Reporter interface
- Log meaningful information
- Generate structured output files
- Include timestamps and durations

### `/tests/`
Test specifications organized by feature/module.

**Structure**:
```
tests/
├── auth/           # Authentication tests
├── e2e/            # End-to-end user flows
├── api/            # API integration tests
└── regression/     # Regression test suite
```

**Naming Convention**: `{feature}.spec.ts`

### `/test-data/`
Static test data files in JSON format.

**Example (`users.json`)**:
```json
{
  "validUser": {
    "email": "valid@test.com",
    "password": "SecurePass123"
  },
  "adminUser": {
    "email": "admin@test.com",
    "password": "AdminPass456"
  }
}
```

## File Naming Conventions

- **Page Objects**: `{PageName}Page.ts` (e.g., `LoginPage.ts`)
- **Test Files**: `{feature}.spec.ts` (e.g., `checkout.spec.ts`)
- **Utilities**: `{purpose}.ts` (e.g., `dateHelpers.ts`)
- **Types**: `{domain}Types.ts` (e.g., `userTypes.ts`)

## Import Best Practices

```typescript
// External imports first
import { test, expect, Page } from '@playwright/test';

// Internal imports - absolute paths
import { LoginPage } from '@/pages/LoginPage';
import { TestData } from '@/utils/testData';

// Types
import type { User } from '@/types';
```

## Environment Configuration

**`.env` Structure**:
```bash
# Application
BASE_URL=https://staging.example.com
API_URL=https://api.example.com

# Credentials (use secrets in CI/CD)
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=SecurePassword

# Test Configuration
HEADLESS=true
TIMEOUT=30000
RETRIES=2
```

## Scalability Guidelines

**For Large Applications**:
1. Split page objects by module/feature
2. Create page object factories
3. Use composition over inheritance
4. Implement data-driven testing
5. Maintain separate config per environment
