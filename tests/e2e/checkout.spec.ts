import { expect, test } from "@playwright/test";
import { LoginPage } from "../../pages/login-page";
import { ProductPage } from "../../pages/product-page";
import { CartPage } from "../../pages/cart-page";
import { CheckoutPage } from "../../pages/checkout-page";
import { ThankyouPage } from "../../pages/thankyou-page";

test("user can add item to cart and checkout successful", async ({ page }) => {
  const login = new LoginPage(page)
  const product = new ProductPage(page)
  const cart = new CartPage(page)
  const checkout = new CheckoutPage(page)
  const thankyou = new ThankyouPage(page)
  
  await page.goto("https://merchandise-dev.odds.team/");

  await test.step("login to website", async () => {
    await login.fillLoginFormWith("customer1", "password");
    await login.clickSubmitButton();
    expect(await product.addToCartButtonAppears());
  });

  await test.step("add item to cart", async () => {
    await product.addItemTocart(0);
    await cart.clickCartButton();
    await cart.checkingItemInCartIsCorrectWith("0000000001", "79.69");
  });

  await test.step("checkout item in cart", async () => {
    await checkout.clickCheckoutButton();
    await checkout.fillCheckoutForm("Suphachai", "Yarasai", "ohmmy@mailinator.com", "10000");
    await checkout.summaryCheckingWith(79.69, 0, 5.58, 85.27);
  });

  await test.step("confirm payment and show thank you message", async () => {
    await checkout.clickConfirmPaymentButton();
    expect(await thankyou.thankYouMessageAppears());
  });
});

test("user can add item in second page to cart and checkout successful", async ({ page }) => {
  const login = new LoginPage(page)
  const product = new ProductPage(page)
  const cart = new CartPage(page)
  const checkout = new CheckoutPage(page)
  const thankyou = new ThankyouPage(page)

  await page.goto("https://merchandise-dev.odds.team/");

  await test.step("login to website", async () => {
    await login.fillLoginFormWith("customer1", "password");
    await login.clickSubmitButton();
    expect(await product.addToCartButtonAppears());
  });

  await test.step("go to next page", async () => {
    await product.clickNextPageButton();
    await product.addToCartButtonAppears();
  });

  await test.step("add item to cart", async () => {
    await product.addItemTocart(1);
    await cart.clickCartButton();
    await cart.checkingItemInCartIsCorrectWith("0000000012", "18.96");
  });

  await test.step("checkout item in cart", async () => {
    await checkout.clickCheckoutButton();
    await checkout.fillCheckoutForm("Suphachai", "Yarasai", "ohmmy@mailinator.com", "10000");
    await checkout.summaryCheckingWith(18.96, 0, 1.33, 20.29);
  });

  await test.step("confirm payment and show thank you message", async () => {
    await checkout.clickConfirmPaymentButton();
    expect(await thankyou.thankYouMessageAppears());
  });
});
