import { test, expect } from '../fixtures/fixtures';
import checkoutData from '../test-data/checkout.json';
import usersData from '../test-data/users.json';
// Test suite for TTACart Login to Checkout
//Refer /docs/test-cases.md for detailed test cases and scenarios



test.describe('TTACart Login to Checkout', { tag: ['@smoke', '@regression'] }, () => {
  /**
 * End-to-end happy path: login → add items to cart → verify cart →
 * checkout (enter details) → review overview → confirm order → logout.
 *
 * All page objects are injected via custom fixtures (see fixtures file),
 * so no manual `new XxxPage(page)` setup is needed here.
 */

  test('Login to checkout - end to end', async ({ page,
    loginPage,
    inventoryPage,
    verifyCart,
    checkoutPage,
    checkoutOverview,
    checkoutComplete,
    burgerMenuAndLogout
  }) => {


    // ## TC01 – Login with a valid user
    await test.step('Verify successful login', async () => {
      await loginPage.goto();
      await loginPage.login(usersData[0].standardUsername, process.env.TTA_PASSWORD!);

      await expect(page).toHaveURL(/inventory/);

    });


    //## TC02 – Add TTA Fleece Jacket to cart
    await test.step('Add TTA Fleece Jacket to cart', async () => {

      await inventoryPage.addFleeceJacketToCart();
      await expect(inventoryPage.shoppingCartBadge).toHaveText('1');

      await inventoryPage.shoppingCartBadge.click();
    });

    //## TC03 – Verify product details in cart
    await test.step('Verify product details in cart', async () => {

      await expect(verifyCart.inventoryItemName).toHaveText('TTA Fleece Jacket');
      await expect(verifyCart.inventoryItemPrice).toHaveText('$49.99');

      await verifyCart.ClickOnCheckoutButton();
      await expect(page).toHaveURL(/checkout-step-one/);

    });

    //## TC04 – Enter checkout information
    await test.step('Enter checkout information', async () => {


      for (const data of checkoutData) {
        await checkoutPage.enterCheckoutInformation(data.firstName, data.lastName, data.pinCode);
      }

      await expect(page).toHaveURL(/checkout-step-two/);
    });

    //## TC05 – Verify checkout overview and total amount

    await test.step('Verify the amount in Checkout Overview', async () => {


      await expect(checkoutOverview.inventoryItemName).toHaveText('TTA Fleece Jacket');
      await expect(checkoutOverview.subtotalLabel).toHaveText('Item total: $49.99');
      await expect(checkoutOverview.taxLabel).toHaveText('Tax: $4.00');
      await expect(checkoutOverview.totalLabel).toHaveText('Total: $53.99');

      await checkoutOverview.clickFinishButton();

      await expect(page).toHaveURL(/checkout-complete/);
    });

    //## TC06 – Complete the order
    await test.step('Complete the Order and Click on Back Home Button', async () => {

      await expect(checkoutComplete.completeHeader).toHaveText('Thank you for your order!');
      await checkoutComplete.clickBackHomeButton();
      await expect(page).toHaveURL(/inventory/);

    });

    //## TC07 – Logout
    await test.step('Click on Logout ', async () => {

      await burgerMenuAndLogout.ClickOnLogoutButton();
      await expect(page).toHaveURL(/ttacart\/$/);

    });

  });

});



