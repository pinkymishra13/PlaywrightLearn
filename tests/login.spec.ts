import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

const DEMO_USER = 'standard_user';
const DEMO_PASSWORD = 'secret_sauce';

test.describe('Sauce Demo login', () => {
  test('successful login opens the inventory', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(DEMO_USER, DEMO_PASSWORD);

    await expect(page).toHaveURL(/\/inventory\.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('invalid password shows an error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(DEMO_USER, 'wrong-password');

    await expect(loginPage.errorBanner).toHaveText(
      'Epic sadface: Username and password do not match any user in this service',
    );
  });

  test('empty fields show the required-field errors', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.loginButton.click();
    await expect(loginPage.errorBanner).toHaveText('Epic sadface: Username is required');

    await loginPage.login(DEMO_USER, '');
    await expect(loginPage.errorBanner).toHaveText('Epic sadface: Password is required');
  });
});
