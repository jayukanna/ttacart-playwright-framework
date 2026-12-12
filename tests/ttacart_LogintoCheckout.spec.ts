import { test, expect } from '@playwright/test';
import { Loginpage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { VerifyCart } from '../pages/VerifyCart.page';
import { CheckoutUpdateInformation } from '../pages/CheckoutUpdate.page';
import { CheckoutOverview } from '../pages/CheckoutOverview.page';
import { CheckoutComplete } from '../pages/CheckoutComplete.page';
import { BurgerMenuAndLogout } from '../pages/BurgerMenuAndLogout.page';

// Test suite for TTACart Login to Checkout
//Refer /docs/test-cases.md for detailed test cases and scenarios

test.use({ screenshot: 'on', video: 'on', trace: 'on' });

test.describe('TTACart Login to Checkout', () => {

  test('Login to checkout - end to end', async ({ page }) => {


    // ## TC01 – Login with a valid user
    await test.step('Verify successful login', async () => {
      const loginPage = new Loginpage(page);
      await loginPage.goto();
      await loginPage.login('standard_user', 'tta_secret');

      await expect(page).toHaveURL(/inventory/);

    });


    //## TC02 – Add TTA Fleece Jacket to cart
    await test.step('Add TTA Fleece Jacket to cart', async () => {
      const inventoryPage = new InventoryPage(page);
      await inventoryPage.addFleeceJacketToCart();
      await expect(inventoryPage.shoppingCartBadge).toHaveText('1');

      await inventoryPage.shoppingCartBadge.click();
    });

    //## TC03 – Verify product details in cart
    await test.step('Verify product details in cart', async () => {
      const verifyCart = new VerifyCart(page);
      await expect(verifyCart.inventoryItemName).toHaveText('TTA Fleece Jacket');
      await expect(verifyCart.inventoryItemPrice).toHaveText('$49.99');

      await verifyCart.ClickOnCheckoutButton();
      await expect(page).toHaveURL(/checkout-step-one/);

    });

    //## TC04 – Enter checkout information
    await test.step('Enter checkout information', async () => {
      const checkoutPage = new CheckoutUpdateInformation(page);
      await checkoutPage.enterCheckoutInformation('Leela', 'Thomas', '600096');

      await expect(page).toHaveURL(/checkout-step-two/);
    });

    //## TC05 – Verify checkout overview and total amount

    await test.step('Verify the amount in Checkout Overview', async () => {

      const checkoutOverview = new CheckoutOverview(page);
      await expect(checkoutOverview.inventoryItemName).toHaveText('TTA Fleece Jacket');
      await expect(checkoutOverview.subtotalLabel).toHaveText('Item total: $49.99');
      await expect(checkoutOverview.taxLabel).toHaveText('Tax: $4.00');
      await expect(checkoutOverview.totalLabel).toHaveText('Total: $53.99');

      await checkoutOverview.clickFinishButton();

      await expect(page).toHaveURL(/checkout-complete/);
    });

    //## TC06 – Complete the order
    await test.step('Complete the Order and Click on Back Home Button', async () => {
      const checkoutComplete = new CheckoutComplete(page);
      await expect(checkoutComplete.completeHeader).toHaveText('Thank you for your order!');
      await checkoutComplete.clickBackHomeButton();
      await expect(page).toHaveURL(/inventory/);

    });

    //## TC07 – Logout
    await test.step('Click on Logout ', async () => {
      const burgerMenuAndLogout = new BurgerMenuAndLogout(page);
      await burgerMenuAndLogout.ClickOnLogoutButton();

      await expect(page).toHaveURL(/ttacart\/$/);

    });

  });

  test('Locked out User  - Verify error message', async ({ page }) => {


    //# TC08 – Login with a locked out user
    await test.step('verify error message for locked out User', async () => {
    const loginPage = new Loginpage(page);
    await loginPage.goto();
      await loginPage.login('locked_out_user', 'tta_secret');
      await expect(loginPage.loginErrorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    });
  });

  test('Wrong Password - Verify error message', async ({ page }) => {
    //# TC09 – Login with a wrong password
    await test.step('verify error message for wrong password', async () => {
    const loginPage = new Loginpage(page);
    await loginPage.goto();
      await loginPage.login('standard_user', 'WrongPassword123*');
      await expect(loginPage.loginErrorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
    });
  });
});



