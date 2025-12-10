import { Page } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly loginField;
  readonly passwordField;
  readonly submitButton;

  constructor(page: Page) {
    this.page = page;
    this.loginField = this.page.getByTestId("login-field");
    this.passwordField = this.page.getByTestId("password-field");
    this.submitButton = this.page.getByTestId("submit-button");
  }

  fillLoginFormWith = async (username: string, password: string) => {
    await this.loginField.fill(username);
    await this.passwordField.fill(password);
  }

  clickSubmitButton = async () => {
    await this.submitButton.click();
  }
}
