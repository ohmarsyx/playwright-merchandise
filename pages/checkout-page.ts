import { Page, expect } from "@playwright/test";

export class CheckoutPage {
  readonly page: Page;
  readonly checkoutButton;
  readonly firstnameField;
  readonly lastnameField;
  readonly emailField;
  readonly zipcodeField;
  readonly confirmPaymentButton;
  readonly cartSummaryContainer;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = this.page.getByTestId("checkout-button");
    this.firstnameField = this.page.getByTestId("firstname-field");
    this.lastnameField = this.page.getByTestId("lastname-field");
    this.emailField = this.page.getByTestId("email-field");
    this.zipcodeField = this.page.getByTestId("zipcode-field");
    this.confirmPaymentButton = this.page.getByTestId("confirm-payment-button");
    this.cartSummaryContainer = this.page.getByTestId("cart-summary-container");
  }

  clickCheckoutButton = async () => {
    await this.checkoutButton.click();
  };

  fillCheckoutForm = async (
    fname: string,
    lname: string,
    email: string,
    zipcode: string
  ) => {
    await this.firstnameField.fill(fname);
    await this.lastnameField.fill(lname);
    await this.emailField.fill(email);
    await this.zipcodeField.fill(zipcode);
  };

  summaryCheckingWith = async (
    subtotal: number,
    fee: number,
    vat: number,
    total: number
  ) => {
    await expect(this.cartSummaryContainer).toContainText(`Subtotal: ${subtotal}THB`);
    await expect(this.cartSummaryContainer).toContainText(`Shipping fee: ${fee}THB`);
    await expect(this.cartSummaryContainer).toContainText(`VAT 7%: ${vat}THB`);
    await expect(this.cartSummaryContainer).toContainText(`Total: ${total}THB`);
  };

  clickConfirmPaymentButton = async () => {
    await this.confirmPaymentButton.click();
  }
}