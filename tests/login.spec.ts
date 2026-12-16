import { test, expect } from '@playwright/test';
import { Loginpage } from '../pages/login.page';
import usersData from '../test-data/users.json';




test.describe('TTACart - Lockout and Wrong Password', () => {


  test('Locked out User  - Verify error message', async ({ page }) => {


    //# TC08 – Login with a locked out user
    await test.step('verify error message for locked out User', async () => {
      const loginPage = new Loginpage(page);
      await loginPage.goto();
      await loginPage.login(usersData[0].lockedoutUsername, process.env.TTA_PASSWORD!);
      await expect(loginPage.loginErrorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    });
  });

  test('Wrong Password - Verify error message', async ({ page }) => {
    //# TC09 – Login with a wrong password
    await test.step('verify error message for wrong password', async () => {
      const loginPage = new Loginpage(page);
      await loginPage.goto();
      await loginPage.login(usersData[0].standardUsername, 'WrongPassword123*');
      await expect(loginPage.loginErrorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
    });
  });

});