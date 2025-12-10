import { Page, expect } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly cartButton;
  readonly skuText;
  readonly subtotalPriceContainer;

  constructor(page: Page) {
    this.page = page;
    this.cartButton = this.page.getByTestId("cart");
    this.skuText = this.page.getByTestId("sku");
    this.subtotalPriceContainer = this.page.getByTestId("subtotal-price-container");
  }

  clickCartButton = async () => {
    await this.cartButton.click();
  };

  checkingItemInCartIsCorrectWith = async (sku: string, price: string) => {
      await expect(this.skuText).toContainText(sku);
      await expect(this.subtotalPriceContainer).toContainText(`Subtotal: ${price}THB`);
  };
}
