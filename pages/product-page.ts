import { Page, expect } from "@playwright/test";

export class ProductPage {
  readonly page: Page;
  readonly addToCartButton;
  readonly bottomControllerContainer;
  readonly nextPageButton;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = this.page.getByTestId("add-to-cart-button");
    this.bottomControllerContainer = this.page.getByTestId("bottom-controller-container");
    this.nextPageButton = this.bottomControllerContainer.getByTestId("next-page-button");
  }

  addToCartButtonAppears = async () => {
    await expect(this.addToCartButton.first()).toBeVisible();
  }

  clickNextPageButton = async () => {
    await this.nextPageButton.click();
  };

  addItemTocart = async (item_index: number) => {
      await this.addToCartButton.nth(item_index).click();
  };
}
