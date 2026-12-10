import { test, expect, } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InternetLoginPage } from './pages/InternetLoginPage';

const DEMO_USER = 'tomsmith';
const DEMO_PASSWORD = 'SuperSecretPassword!';

test.describe('internet Login', () => {
    test('successful login opens the inventory', async ({ page }) => {
        const loginPage = new InternetLoginPage(page);
        await loginPage.goto();

        await expect(page).toHaveURL(/\/secure/);

        await expect(page.locator('h2'))
            .toHaveText('Secure Areahh');
    });
});

