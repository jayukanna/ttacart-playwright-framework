import { test, expect } from '@playwright/test';
import { Loginpage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';

// Test suite for TTACart Login to Checkout
//Refer /docs/test-cases.md for detailed test cases and scenarios

test.use({ screenshot: 'on' });

test.describe('TTACart Login to Checkout', () => {

  test('TC01 - Login with a valid user', async ({ page }) => {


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
    });

    //## TC03 – Verify product details in cart



    //## TC04 – Enter checkout information
    //## TC05 – Verify checkout overview and total amount
    //## TC06 – Complete the order
    //## TC07 – Logout




  });
});



