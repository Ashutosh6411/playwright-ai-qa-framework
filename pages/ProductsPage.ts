import { type Locator, type Page } from '@playwright/test';

export class ProductsPage {
  private readonly productsHeading: Locator;
  private readonly cartBadge: Locator;
  private readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.productsHeading = page.getByText('Products', { exact: true });
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  getProductsHeading(): Locator {
    return this.productsHeading;
  }

  async addProductToCart(productId: string): Promise<void> {
    await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click();
  }

  getRemoveProductButton(productId: string): Locator {
    return this.page.locator(`[data-test="remove-${productId}"]`);
  }

  getCartBadge(): Locator {
    return this.cartBadge;
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
