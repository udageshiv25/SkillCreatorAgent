import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../src/pages/base/BasePage';

/**
 * Home Page - Example implementation
 * Demonstrates POM best practices
 */
export class HomePage extends BasePage {
  // Locators - grouped by functionality
  
  // Header section
  private readonly logo: Locator;
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;
  private readonly cartIcon: Locator;
  private readonly userMenuButton: Locator;
  
  // Navigation menu
  private readonly navProducts: Locator;
  private readonly navAbout: Locator;
  private readonly navContact: Locator;
  
  // Featured products section
  private readonly featuredProductsSection: Locator;
  private readonly productCards: Locator;
  
  // Footer
  private readonly newsletterInput: Locator;
  private readonly subscribeButton: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators
    this.logo = page.getByRole('link', { name: 'Company Logo' });
    this.searchInput = page.locator('[data-testid="search-input"]');
    this.searchButton = page.locator('[data-testid="search-button"]');
    this.cartIcon = page.locator('[data-testid="cart-icon"]');
    this.userMenuButton = page.locator('[data-testid="user-menu"]');
    
    this.navProducts = page.getByRole('link', { name: 'Products' });
    this.navAbout = page.getByRole('link', { name: 'About Us' });
    this.navContact = page.getByRole('link', { name: 'Contact' });
    
    this.featuredProductsSection = page.locator('[data-testid="featured-products"]');
    this.productCards = page.locator('[data-testid="product-card"]');
    
    this.newsletterInput = page.locator('[data-testid="newsletter-email"]');
    this.subscribeButton = page.locator('[data-testid="subscribe-button"]');
  }

  // Navigation methods
  async navigateToHome(): Promise<void> {
    await this.navigateTo('/');
    await this.waitForLoadState('networkidle');
  }

  async clickLogo(): Promise<void> {
    await this.click(this.logo);
  }

  // Search functionality
  async searchForProduct(query: string): Promise<void> {
    await this.fill(this.searchInput, query);
    await this.click(this.searchButton);
    await this.page.waitForURL(/search/);
  }

  async getSearchSuggestions(): Promise<string[]> {
    await this.searchInput.click();
    const suggestions = this.page.locator('[data-testid="search-suggestion"]');
    return await suggestions.allTextContents();
  }

  // Navigation menu actions
  async navigateToProducts(): Promise<void> {
    await this.click(this.navProducts);
    await this.page.waitForURL(/products/);
  }

  async navigateToAbout(): Promise<void> {
    await this.click(this.navAbout);
    await this.page.waitForURL(/about/);
  }

  async navigateToContact(): Promise<void> {
    await this.click(this.navContact);
    await this.page.waitForURL(/contact/);
  }

  // User menu interactions
  async openUserMenu(): Promise<void> {
    await this.click(this.userMenuButton);
    await this.page.locator('[data-testid="user-dropdown"]').waitFor({ state: 'visible' });
  }

  async logout(): Promise<void> {
    await this.openUserMenu();
    await this.page.getByRole('button', { name: 'Logout' }).click();
    await this.page.waitForURL(/login/);
  }

  // Cart functionality
  async getCartItemCount(): Promise<number> {
    const badge = this.page.locator('[data-testid="cart-badge"]');
    const count = await badge.textContent();
    return count ? parseInt(count) : 0;
  }

  async openCart(): Promise<void> {
    await this.click(this.cartIcon);
    await this.page.locator('[data-testid="cart-drawer"]').waitFor({ state: 'visible' });
  }

  // Featured products section
  async getFeaturedProductTitles(): Promise<string[]> {
    await this.featuredProductsSection.waitFor({ state: 'visible' });
    const titles = this.productCards.locator('[data-testid="product-title"]');
    return await titles.allTextContents();
  }

  async clickFeaturedProduct(index: number): Promise<void> {
    const product = this.productCards.nth(index);
    await this.click(product);
    await this.page.waitForURL(/product/);
  }

  async addFeaturedProductToCart(productTitle: string): Promise<void> {
    const product = this.page.locator('[data-testid="product-card"]', { hasText: productTitle });
    await product.locator('[data-testid="add-to-cart"]').click();
    
    // Wait for success notification
    await this.page.locator('[data-testid="cart-notification"]').waitFor({ state: 'visible' });
  }

  // Newsletter subscription
  async subscribeToNewsletter(email: string): Promise<void> {
    await this.fill(this.newsletterInput, email);
    await this.click(this.subscribeButton);
  }

  async getSubscriptionConfirmationMessage(): Promise<string> {
    const message = this.page.locator('[data-testid="subscription-message"]');
    await message.waitFor({ state: 'visible' });
    return await this.getText(message);
  }

  // Verification methods
  async isHomePageLoaded(): Promise<boolean> {
    return await this.featuredProductsSection.isVisible();
  }

  async isUserLoggedIn(): Promise<boolean> {
    return await this.userMenuButton.isVisible();
  }

  async getWelcomeMessage(): Promise<string> {
    const message = this.page.locator('[data-testid="welcome-message"]');
    return await this.getText(message);
  }

  async isFeaturedProductsVisible(): Promise<boolean> {
    return await this.featuredProductsSection.isVisible();
  }

  // Utility methods
  async scrollToFeaturedProducts(): Promise<void> {
    await this.featuredProductsSection.scrollIntoViewIfNeeded();
  }

  async takeHomePageScreenshot(): Promise<void> {
    await this.takeScreenshot('homepage');
  }
}
