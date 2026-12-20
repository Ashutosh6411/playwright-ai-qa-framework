import { type Locator, type Page } from '@playwright/test';

export class CartPage {
  private readonly cartItems: Locator;

  constructor(private readonly page: Page) {
    this.cartItems = page.locator('[data-test="inventory-item"]');
  }

  getProduct(productName: string): Locator {
    return this.page.getByText(productName, { exact: true });
  }

  async removeProduct(productId: string): Promise<void> {
    await this.page.locator(`[data-test="remove-${productId}"]`).click();
  }

  getCartItems(): Locator {
    return this.cartItems;
  }
}
