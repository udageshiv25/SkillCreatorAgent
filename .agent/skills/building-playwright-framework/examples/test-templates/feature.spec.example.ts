import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/HomePage';
import { LoginPage } from '../../src/pages/LoginPage';
import { ProductPage } from '../../src/pages/ProductPage';
import { TestData } from '../../src/utils/testData';

/**
 * Feature Test Template
 * Demonstrates comprehensive test structure with best practices
 */

test.describe('E2E User Journey - Product Purchase', () => {
  let homePage: HomePage;
  let loginPage: LoginPage;
  let productPage: ProductPage;

  // Setup before each test
  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    
    // Navigate to home page
    await homePage.navigateToHome();
  });

  // Teardown after each test
  test.afterEach(async ({ page }, testInfo) => {
    // Capture screenshot on failure
    if (testInfo.status !== testInfo.expectedStatus) {
      await page.screenshot({ 
        path: `test-results/failure-${testInfo.title.replace(/\s+/g, '-')}.png` 
      });
    }
  });

  test('Guest user can browse and add product to cart', async ({ page }) => {
    // Arrange
    const productName = 'Wireless Headphones';
    
    // Act
    await homePage.searchForProduct(productName);
    await page.waitForURL(/search/);
    
    await productPage.clickProduct(productName);
    await page.waitForURL(/product/);
    
    const initialCartCount = await homePage.getCartItemCount();
    await productPage.addToCart();
    
    // Assert
    const newCartCount = await homePage.getCartItemCount();
    expect(newCartCount).toBe(initialCartCount + 1);
    
    const confirmationMessage = await productPage.getAddToCartConfirmation();
    expect(confirmationMessage).toContain('Added to cart');
  });

  test('Registered user can complete full purchase flow', async ({ page }) => {
    // Arrange
    const userData = TestData.getUsers().validUser;
    const productName = 'Laptop Stand';
    
    // Act - Login
    await homePage.openUserMenu();
    await page.getByRole('link', { name: 'Login' }).click();
    
    await loginPage.login(userData.email, userData.password);
    await page.waitForURL(/dashboard/);
    
    // Act - Search and add product
    await homePage.searchForProduct(productName);
    await productPage.clickProduct(productName);
    await productPage.addToCart();
    
    // Act - Proceed to checkout
    await homePage.openCart();
    await page.getByRole('button', { name: 'Checkout' }).click();
    
    // Assert - User is on checkout page
    expect(page.url()).toContain('/checkout');
    
    // Assert - Product is in checkout
    const checkoutItems = await page.locator('[data-testid="checkout-item"]').allTextContents();
    expect(checkoutItems.some(item => item.includes(productName))).toBeTruthy();
  });

  test('User can filter products by category and price', async ({ page }) => {
    // Navigate to products page
    await homePage.navigateToProducts();
    
    // Apply category filter
    await page.getByRole('button', { name: 'Electronics' }).click();
    await page.waitForLoadState('networkidle');
    
    // Apply price filter
    await page.locator('[data-testid="price-min"]').fill('50');
    await page.locator('[data-testid="price-max"]').fill('200');
    await page.getByRole('button', { name: 'Apply Filters' }).click();
    
    // Wait for filtered results
    await page.waitForSelector('[data-testid="product-card"]');
    
    // Get all product prices
    const prices = await page.locator('[data-testid="product-price"]').allTextContents();
    const numericPrices = prices.map(p => parseFloat(p.replace(/[^0-9.]/g, '')));
    
    // Assert all prices are within range
    numericPrices.forEach(price => {
      expect(price).toBeGreaterThanOrEqual(50);
      expect(price).toBeLessThanOrEqual(200);
    });
  });

  test('Newsletter subscription works correctly', async ({ page }) => {
    // Generate random email
    const email = TestData.generateRandomEmail();
    
    // Subscribe
    await homePage.subscribeToNewsletter(email);
    
    // Verify confirmation
    const message = await homePage.getSubscriptionConfirmationMessage();
    expect(message).toContain('Successfully subscribed');
  });

  test.describe('Responsive Design Tests', () => {
    test.use({ viewport: { width: 375, height: 667 } }); // Mobile viewport
    
    test('Mobile menu works correctly', async ({ page }) => {
      // Open mobile menu
      await page.getByRole('button', { name: 'Menu' }).click();
      
      // Verify menu is visible
      const mobileMenu = page.locator('[data-testid="mobile-menu"]');
      await expect(mobileMenu).toBeVisible();
      
      // Navigate to products
      await mobileMenu.getByRole('link', { name: 'Products' }).click();
      
      // Verify navigation
      expect(page.url()).toContain('/products');
    });
  });

  test.describe('Accessibility Tests', () => {
    test('Home page is keyboard navigable', async ({ page }) => {
      // Tab through interactive elements
      await page.keyboard.press('Tab'); // Logo
      await page.keyboard.press('Tab'); // Search input
      await page.keyboard.press('Tab'); // Search button
      
      // Verify focus is on search button
      const focusedElement = await page.evaluate(() => document.activeElement?.getAttribute('data-testid'));
      expect(focusedElement).toBe('search-button');
      
      // Activate search with keyboard
      await page.keyboard.press('Enter');
      
      // Verify search functionality works with keyboard
      await expect(page).toHaveURL(/search/);
    });
  });

  test.describe('Performance Tests', () => {
    test('Home page loads within acceptable time', async ({ page }) => {
      const startTime = Date.now();
      
      await homePage.navigateToHome();
      await page.waitForLoadState('networkidle');
      
      const loadTime = Date.now() - startTime;
      
      // Assert page loads in under 3 seconds
      expect(loadTime).toBeLessThan(3000);
    });
  });

  test.describe('Error Handling', () => {
    test('Displays error for invalid search', async ({ page }) => {
      const invalidSearch = 'xyznonexistentproduct12345';
      
      await homePage.searchForProduct(invalidSearch);
      
      const noResultsMessage = page.locator('[data-testid="no-results"]');
      await expect(noResultsMessage).toBeVisible();
      await expect(noResultsMessage).toContainText('No products found');
    });
    
    test('Handles out of stock products gracefully', async ({ page }) => {
      await homePage.navigateToProducts();
      
      // Click on out of stock product
      await page.getByText('Out of Stock Item').click();
      
      const addToCartButton = page.locator('[data-testid="add-to-cart"]');
      
      // Assert button is disabled
      await expect(addToCartButton).toBeDisabled();
      
      // Assert notification is shown
      const notification = page.locator('[data-testid="stock-notification"]');
      await expect(notification).toContainText('Currently unavailable');
    });
  });
});

// Data-driven test example
test.describe('Search Functionality with Multiple Queries', () => {
  const searchQueries = [
    { query: 'laptop', expectedResults: true },
    { query: 'headphones', expectedResults: true },
    { query: 'xyzinvalid', expectedResults: false },
  ];

  for (const { query, expectedResults } of searchQueries) {
    test(`Search for "${query}" should ${expectedResults ? 'return results' : 'show no results'}`, async ({ page }) => {
      const homePage = new HomePage(page);
      await homePage.navigateToHome();
      
      await homePage.searchForProduct(query);
      await page.waitForLoadState('networkidle');
      
      if (expectedResults) {
        const products = page.locator('[data-testid="product-card"]');
        await expect(products.first()).toBeVisible();
      } else {
        const noResults = page.locator('[data-testid="no-results"]');
        await expect(noResults).toBeVisible();
      }
    });
  }
});
