import { test, expect } from '../fixtures/fixtures';
import usersData from '../test-data/users.json';




test.describe('TTACart - Lockout and Wrong Password', () => {


  test('Locked out User  - Verify error message',{ tag: ['@regression'] }, async ({ page, loginPage }) => {


    //# TC08 – Login with a locked out user
    await test.step('verify error message for locked out User', async () => {     
      await loginPage.goto();
      await loginPage.login(usersData[0].lockedoutUsername, process.env.TTA_PASSWORD!);
      await expect(loginPage.loginErrorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    });
  });

  test('Wrong Password - Verify error message', { tag: ['@regression'] }, async ({ page, loginPage }) => {
    //# TC09 – Login with a wrong password
    await test.step('verify error message for wrong password', async () => {      
      await loginPage.goto();
      await loginPage.login(usersData[0].standardUsername, 'WrongPassword123*');
      await expect(loginPage.loginErrorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
    });
  });

});