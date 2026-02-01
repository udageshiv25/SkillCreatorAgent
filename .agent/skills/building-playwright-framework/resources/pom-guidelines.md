# Page Object Model (POM) Best Practices

## Core Principles

### 1. Single Responsibility
Each page object should represent one page or component.

**Good**:
```typescript
export class LoginPage extends BasePage {
  // Only login-related functionality
}

export class DashboardPage extends BasePage {
  // Only dashboard-related functionality
}
```

**Avoid**:
```typescript
export class ApplicationPages extends BasePage {
  // DON'T mix multiple pages in one class
}
```

### 2. Encapsulation
Hide implementation details, expose only necessary methods.

**Good**:
```typescript
export class CheckoutPage extends BasePage {
  private readonly cardNumberInput: Locator;
  private readonly cvvInput: Locator;
  
  async fillPaymentDetails(card: string, cvv: string): Promise<void> {
    // Implementation hidden
    await this.fill(this.cardNumberInput, card);
    await this.fill(this.cvvInput, cvv);
  }
}
```

**Avoid**:
```typescript
// DON'T expose internal locators
export class CheckoutPage extends BasePage {
  public readonly cardNumberInput: Locator; // Should be private
}
```

### 3. Meaningful Method Names
Use action-oriented, descriptive names.

**Good**:
```typescript
async completeCheckout(): Promise<void>
async addItemToCart(productId: string): Promise<void>
async verifyOrderConfirmation(): Promise<boolean>
```

**Avoid**:
```typescript
async doStuff(): Promise<void>
async click1(): Promise<void>
async test(): Promise<void>
```

## Locator Strategies

### Priority Order
1. **Test IDs** (most stable)
   ```typescript
   page.locator('[data-testid="submit-button"]')
   ```

2. **Role + Name** (accessible)
   ```typescript
   page.getByRole('button', { name: 'Submit' })
   ```

3. **Text Content** (user-centric)
   ```typescript
   page.getByText('Welcome back')
   ```

4. **CSS/XPath** (last resort)
   ```typescript
   page.locator('div.container > button:first-child')
   ```

### Locator Best Practices

**Use Constants for Reusable Selectors**:
```typescript
export class LoginPage extends BasePage {
  private static readonly SELECTORS = {
    emailInput: '[data-testid="email"]',
    passwordInput: '[data-testid="password"]',
    submitButton: '[data-testid="login-submit"]',
  };

  readonly emailInput: Locator;
  
  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator(LoginPage.SELECTORS.emailInput);
  }
}
```

## Method Design Patterns

### 1. Navigation Methods
```typescript
async navigateToLogin(): Promise<void> {
  await this.page.goto('/login');
  await this.waitForLoadState('networkidle');
}
```

### 2. Action Methods
```typescript
async submitForm(): Promise<void> {
  await this.click(this.submitButton);
  await this.page.waitForURL(/dashboard/);
}
```

### 3. Verification Methods
```typescript
async isLoggedIn(): Promise<boolean> {
  return await this.userProfile.isVisible();
}

async getWelcomeMessage(): Promise<string> {
  return await this.getText(this.welcomeMessage);
}
```

### 4. Composite Actions
```typescript
async loginAsUser(email: string, password: string): Promise<void> {
  await this.fill(this.emailInput, email);
  await this.fill(this.passwordInput, password);
  await this.submitForm();
  await this.page.waitForURL(/dashboard/);
}
```

## Wait Strategies

**Use Explicit Waits**:
```typescript
async waitForDashboardLoad(): Promise<void> {
  await this.page.waitForSelector('[data-testid="dashboard-content"]', {
    state: 'visible',
    timeout: 10000
  });
}
```

**Avoid Sleep/Arbitrary Delays**:
```typescript
// ❌ DON'T
await this.page.waitForTimeout(3000);

// ✅ DO
await this.element.waitFor({ state: 'visible' });
```

## Return Types

**Methods should return**:
- `Promise<void>` for actions
- `Promise<boolean>` for checks
- `Promise<string>` for text retrieval
- `Promise<{PageObject}>` for page transitions

```typescript
async clickCheckout(): Promise<CheckoutPage> {
  await this.click(this.checkoutButton);
  return new CheckoutPage(this.page);
}
```

## Error Handling

**Add descriptive errors**:
```typescript
async selectProduct(productName: string): Promise<void> {
  const product = this.page.getByText(productName);
  
  if (!(await product.isVisible())) {
    throw new Error(`Product "${productName}" not found on the page`);
  }
  
  await this.click(product);
}
```

## Documentation

**Use JSDoc for complex methods**:
```typescript
/**
 * Searches for a product and navigates to its details page
 * @param query - The search term
 * @param filters - Optional filter criteria
 * @returns ProductPage instance
 * @throws Error if no products found
 */
async searchProduct(query: string, filters?: SearchFilters): Promise<ProductPage> {
  // Implementation
}
```

## Composition Over Inheritance

**For shared components, use composition**:
```typescript
export class HeaderComponent {
  constructor(private page: Page) {}
  
  async clickLogo(): Promise<void> {
    await this.page.getByRole('link', { name: 'Home' }).click();
  }
}

export class HomePage extends BasePage {
  readonly header: HeaderComponent;
  
  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
  }
}
```

## Anti-Patterns to Avoid

❌ **Assertions in Page Objects**
```typescript
// DON'T
async verifyTitle(): Promise<void> {
  expect(await this.page.title()).toBe('Expected Title');
}
```

✅ **Return values for assertions in tests**
```typescript
// DO
async getTitle(): Promise<string> {
  return await this.page.title();
}

// In test file
expect(await loginPage.getTitle()).toBe('Expected Title');
```

❌ **Test Logic in Page Objects**
```typescript
// DON'T include test decision logic
```

❌ **Hardcoded Test Data**
```typescript
// DON'T
async login(): Promise<void> {
  await this.fill(this.emailInput, 'hardcoded@test.com');
}
```

✅ **Parameterized Methods**
```typescript
// DO
async login(email: string, password: string): Promise<void> {
  await this.fill(this.emailInput, email);
  await this.fill(this.passwordInput, password);
}
```
