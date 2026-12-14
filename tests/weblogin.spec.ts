import { test, expect, } from '@playwright/test';
import { WebAutomations } from './pages/Webpage';

const USER = 'Tester';
const PASSWORD = 'test';

test.describe('web Login', () => {
    test('successful login opens the inventory', async ({ page }) => {
        const loginPage = new WebAutomations(page);
        await loginPage.goto();
     await expect(page).toHaveURL(/WebOrders/);

      

  });
});