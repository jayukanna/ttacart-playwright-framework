import { test as base } from '@playwright/test';
import { Loginpage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';
import { VerifyCart } from '../pages/VerifyCart.page';
import { CheckoutUpdateInformation } from '../pages/CheckoutUpdate.page';
import { CheckoutOverview } from '../pages/CheckoutOverview.page';
import { CheckoutComplete } from '../pages/CheckoutComplete.page';
import { BurgerMenuAndLogout } from '../pages/BurgerMenuAndLogout.page';

type MyFixtures = {

    loginPage: Loginpage;
    inventoryPage: InventoryPage;
    verifyCart: VerifyCart;
    checkoutPage: CheckoutUpdateInformation;
    checkoutOverview: CheckoutOverview;
    checkoutComplete: CheckoutComplete;
    burgerMenuAndLogout: BurgerMenuAndLogout;
};

export const test = base.extend<MyFixtures>({

    loginPage: async ({ page }, use) => {
        const loginPage = new Loginpage(page);
        await use(loginPage);


    },
    inventoryPage: async ({ page }, use) => {
        const inventoryPage = new InventoryPage(page);
        await use(inventoryPage);
    },
    verifyCart: async ({ page }, use) => {
        const verifyCart = new VerifyCart(page);
        await use(verifyCart);
    },
    checkoutPage: async ({ page }, use) => {
        const checkoutUpdateInformation = new CheckoutUpdateInformation(page);
        await use(checkoutUpdateInformation);
    },
    checkoutOverview: async ({ page }, use) => {
        const checkoutOverview = new CheckoutOverview(page);
        await use(checkoutOverview);
    },

    checkoutComplete: async ({ page }, use) => {
        const checkoutComplete = new CheckoutComplete(page);
        await use(checkoutComplete);
    },
    burgerMenuAndLogout: async ({ page }, use) => {
        const burgerMenuAndLogout = new BurgerMenuAndLogout(page);
        await use(burgerMenuAndLogout);
    }

});

export { expect } from '@playwright/test';