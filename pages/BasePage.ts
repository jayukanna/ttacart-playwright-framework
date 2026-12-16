import {Page} from '@playwright/test';

/**
 * BasePage is the parent class for all page objects in the framework.
 * It stores the Playwright `page` instance, so every page class that
 * extends it (e.g. LoginPage, ShoppingPage) can use the same browser page
 * without declaring it again. Shared helpers that all pages need, such as
 * navigation or waits, can be added here later.
 */

export class BasePage {
    readonly page: Page;

    constructor(page:Page) {
        this.page = page;
    }
}