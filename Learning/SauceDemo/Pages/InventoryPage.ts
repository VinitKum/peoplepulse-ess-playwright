import { expect, Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.pageTitle = page.getByText('Products', { exact: true });
    this.inventoryItems = page.locator('.inventory_item');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.inventoryItems.first()).toBeVisible();
  }

  async addFirstItemToCart(): Promise<void> {
    await this.inventoryItems.first().getByRole('button', { name: 'Add to cart' }).click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
