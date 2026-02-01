---
name: building-playwright-framework
description: Creates production-ready Playwright test automation frameworks from scratch using TypeScript/JavaScript with Page Object Model architecture, custom reporters, and industry best practices. Use when the user wants to set up a new Playwright testing framework, needs POM implementation, mentions test automation setup, or requests a complete test framework with custom reporting.
---

# Building Playwright Framework

## When to use this skill

- User requests a new Playwright test automation framework from scratch
- User mentions setting up Playwright with POM (Page Object Model)
- User wants custom reporter implementation in Playwright
- User needs a complete test framework with proper structure and guidelines
- User provides domain/application to automate and wants full framework setup

## Workflow

Before building the framework, complete this checklist:

- [ ] Ask user for domain name/application URL
- [ ] Ask for automation requirements (features to test)
- [ ] Confirm TypeScript vs JavaScript preference (default: TypeScript)
- [ ] Ask about CI/CD integration needs (GitHub Actions, Jenkins, etc.)
- [ ] Initialize project structure with proper folders
- [ ] Set up Playwright configuration with best practices
- [ ] Implement POM architecture with base classes
- [ ] Create custom reporter
- [ ] Generate sample tests based on requirements
- [ ] Add utilities, helpers, and test data management
- [ ] Create comprehensive README with setup instructions

## Instructions

### Step 1: Gather Requirements

Ask the user:

1. **Domain/Application URL**: What application will be tested?
2. **Test Scenarios**: Which features/flows need automation? (e.g., login, checkout, search)
3. **Language Preference**: TypeScript (recommended) or JavaScript?
4. **CI/CD Platform**: GitHub Actions, Jenkins, GitLab CI, or None?
5. **Browsers**: Which browsers to test? (default: Chromium, Firefox, WebKit)
6. **Parallel Execution**: How many workers? (default: based on CPU cores)

### Step 2: Initialize Project Structure

Create the following folder structure:

```
playwright-framework/
├── .github/
│   └── workflows/
│       └── playwright.yml          # CI/CD workflow
├── src/
│   ├── pages/                      # Page Object Models
│   │   ├── base/
│   │   │   └── BasePage.ts
│   │   ├── LoginPage.ts
│   │   └── HomePage.ts
│   ├── fixtures/                   # Custom fixtures
│   │   └── customFixtures.ts
│   ├── utils/                      # Utility functions
│   │   ├── testData.ts
│   │   ├── helpers.ts
│   │   └── config.ts
│   ├── reporters/                  # Custom reporters
│   │   └── CustomReporter.ts
│   └── types/                      # TypeScript types
│       └── index.ts
├── tests/
│   ├── auth/
│   │   └── login.spec.ts
│   ├── e2e/
│   │   └── userFlow.spec.ts
│   └── api/                        # API tests (optional)
│       └── api.spec.ts
├── test-data/                      # Test data files
│   ├── users.json
│   └── config.json
├── test-results/                   # Test execution results
├── playwright-report/              # HTML reports
├── .env                           # Environment variables
├── .env.example
├── .gitignore
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

### Step 3: Set Up Package Configuration

Generate `package.json` with required dependencies:

```json
{
  "name": "playwright-automation-framework",
  "version": "1.0.0",
  "description": "Production-ready Playwright test automation framework",
  "scripts": {
    "test": "playwright test",
    "test:headed": "playwright test --headed",
    "test:debug": "playwright test --debug",
    "test:ui": "playwright test --ui",
    "test:chromium": "playwright test --project=chromium",
    "test:firefox": "playwright test --project=firefox",
    "test:webkit": "playwright test --project=webkit",
    "test:report": "playwright show-report",
    "test:trace": "playwright show-trace",
    "lint": "eslint src tests --ext .ts",
    "format": "prettier --write \"src/**/*.ts\" \"tests/**/*.ts\""
  },
  "devDependencies": {
    "@playwright/test": "^1.58.0",
    "@types/node": "^20.11.0",
    "typescript": "^5.3.3",
    "dotenv": "^16.4.0",
    "eslint": "^8.56.0",
    "@typescript-eslint/eslint-plugin": "^6.19.0",
    "@typescript-eslint/parser": "^6.19.0",
    "prettier": "^3.2.4"
  }
}
```

### Step 4: Configure Playwright

Create `playwright.config.ts` with best practices:

```typescript
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['list'],
    ['./src/reporters/CustomReporter.ts']
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://example.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10000,
    navigationTimeout: 30000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 13'] },
    },
  ],
  webServer: {
    command: process.env.WEB_SERVER_COMMAND || '',
    url: process.env.BASE_URL,
    reuseExistingServer: !process.env.CI,
  },
});
```

### Step 5: Implement POM Architecture

**Base Page Class** (`src/pages/base/BasePage.ts`):

```typescript
import { Page, Locator } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async click(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }

  async fill(locator: Locator, text: string): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.fill(text);
  }

  async getText(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible' });
    return await locator.textContent() || '';
  }

  async waitForElement(locator: Locator, timeout: number = 10000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `test-results/${name}.png` });
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }

  async reload(): Promise<void> {
    await this.page.reload();
  }

  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  async waitForLoadState(state: 'load' | 'domcontentloaded' | 'networkidle' = 'load'): Promise<void> {
    await this.page.waitForLoadState(state);
  }
}
```

**Example Page Object** (`src/pages/LoginPage.ts`):

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './base/BasePage';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('[data-testid="email"]');
    this.passwordInput = page.locator('[data-testid="password"]');
    this.loginButton = page.locator('[data-testid="login-button"]');
    this.errorMessage = page.locator('[data-testid="error-message"]');
  }

  async login(email: string, password: string): Promise<void> {
    await this.fill(this.emailInput, email);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }

  async getErrorMessage(): Promise<string> {
    return await this.getText(this.errorMessage);
  }

  async isErrorMessageVisible(): Promise<boolean> {
    return await this.errorMessage.isVisible();
  }
}
```

### Step 6: Create Custom Reporter

**Custom Reporter** (`src/reporters/CustomReporter.ts`):

```typescript
import { FullConfig, FullResult, Reporter, Suite, TestCase, TestResult } from '@playwright/test/reporter';
import * as fs from 'fs';
import * as path from 'path';

class CustomReporter implements Reporter {
  private results: any[] = [];
  private startTime: Date = new Date();

  onBegin(config: FullConfig, suite: Suite) {
    console.log(`\n🚀 Starting test execution with ${suite.allTests().length} tests`);
    this.startTime = new Date();
  }

  onTestEnd(test: TestCase, result: TestResult) {
    const status = result.status === 'passed' ? '✅' : result.status === 'failed' ? '❌' : '⚠️';
    console.log(`${status} ${test.title} - ${result.duration}ms`);

    this.results.push({
      title: test.title,
      status: result.status,
      duration: result.duration,
      retries: result.retry,
      error: result.error?.message || null,
      timestamp: new Date().toISOString(),
    });
  }

  onEnd(result: FullResult) {
    const endTime = new Date();
    const duration = endTime.getTime() - this.startTime.getTime();
    
    const summary = {
      totalTests: this.results.length,
      passed: this.results.filter(r => r.status === 'passed').length,
      failed: this.results.filter(r => r.status === 'failed').length,
      skipped: this.results.filter(r => r.status === 'skipped').length,
      duration: `${(duration / 1000).toFixed(2)}s`,
      timestamp: endTime.toISOString(),
      results: this.results,
    };

    const reportDir = path.join(process.cwd(), 'test-results');
    if (!fs.existsSync(reportDir)) {
      fs.mkdirSync(reportDir, { recursive: true });
    }

    fs.writeFileSync(
      path.join(reportDir, 'custom-report.json'),
      JSON.stringify(summary, null, 2)
    );

    console.log(`\n📊 Test Summary:`);
    console.log(`   Total: ${summary.totalTests}`);
    console.log(`   ✅ Passed: ${summary.passed}`);
    console.log(`   ❌ Failed: ${summary.failed}`);
    console.log(`   ⚠️  Skipped: ${summary.skipped}`);
    console.log(`   ⏱️  Duration: ${summary.duration}\n`);
  }
}

export default CustomReporter;
```

### Step 7: Create Utilities and Helpers

**Test Data Helper** (`src/utils/testData.ts`):

```typescript
import * as fs from 'fs';
import * as path from 'path';

export class TestData {
  static loadJSON(fileName: string): any {
    const filePath = path.join(process.cwd(), 'test-data', fileName);
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  }

  static getUsers() {
    return this.loadJSON('users.json');
  }

  static generateRandomEmail(): string {
    return `test_${Date.now()}@example.com`;
  }

  static generateRandomString(length: number = 10): string {
    return Math.random().toString(36).substring(2, length + 2);
  }
}
```

### Step 8: Generate Sample Tests

Based on user requirements, generate test files like:

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { TestData } from '../src/utils/testData';

test.describe('Login Functionality', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await page.goto('/login');
  });

  test('should login successfully with valid credentials', async () => {
    const users = TestData.getUsers();
    await loginPage.login(users.validUser.email, users.validUser.password);
    
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.locator('[data-testid="user-profile"]')).toBeVisible();
  });

  test('should show error with invalid credentials', async () => {
    await loginPage.login('invalid@test.com', 'wrongpass');
    
    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('Invalid credentials');
  });
});
```

### Step 9: Add CI/CD Configuration

**GitHub Actions** (`.github/workflows/playwright.yml`):

```yaml
name: Playwright Tests
on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main, develop ]
jobs:
  test:
    timeout-minutes: 60
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    - uses: actions/setup-node@v4
      with:
        node-version: 20
    - name: Install dependencies
      run: npm ci
    - name: Install Playwright Browsers
      run: npx playwright install --with-deps
    - name: Run Playwright tests
      run: npm run test
      env:
        BASE_URL: ${{ secrets.BASE_URL }}
    - uses: actions/upload-artifact@v4
      if: always()
      with:
        name: playwright-report
        path: playwright-report/
        retention-days: 30
```

### Step 10: Create Documentation

Generate comprehensive `README.md` with:
- Framework overview
- Installation instructions
- Running tests (local and CI/CD)
- Framework structure explanation
- Best practices
- Troubleshooting guide

## Best Practices Applied

**Architecture**:
- Page Object Model for maintainability
- Base page class for reusable methods
- Separation of concerns (pages, tests, utils)

**Configuration**:
- Environment-based configuration
- Retry strategy for flaky tests
- Parallel execution optimization
- Multiple browser support

**Reporting**:
- Custom reporter for detailed insights
- HTML reports for visual review
- JSON reports for CI/CD integration
- Screenshots and videos on failure

**Code Quality**:
- TypeScript for type safety
- ESLint and Prettier for code standards
- Consistent naming conventions
- Comprehensive comments

**Test Data**:
- External JSON files for test data
- Data generators for dynamic data
- Environment variables for sensitive data

## Resources

- [Framework Structure Guide](resources/framework-structure.md)
- [POM Best Practices](resources/pom-guidelines.md)
- [Sample Page Objects](examples/sample-pages/)
- [Test Templates](examples/test-templates/)

## Validation Checklist

Before delivering the framework to the user, verify:

- [ ] All dependencies installed successfully
- [ ] Playwright browsers installed
- [ ] Sample tests run successfully
- [ ] Custom reporter generates output
- [ ] Page objects follow POM principles
- [ ] TypeScript compilation has no errors
- [ ] README is comprehensive and accurate
- [ ] CI/CD workflow is configured (if requested)
- [ ] Environment variables template created
- [ ] Test data structure is clear

## Error Handling

If framework generation fails:
- Check Node.js version (requires v18+)
- Verify network access for package installation
- Ensure write permissions in target directory
- Validate domain URL accessibility

If tests fail initially:
- Update locators based on actual application
- Adjust timeouts in playwright.config.ts
- Check BASE_URL in .env file
- Verify browser compatibility
