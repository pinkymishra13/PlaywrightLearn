import { test, expect, } from '@playwright/test';
import { PractiseAutomation } from './pages/PractiseAutomation';

const DEMO_USER = 'student';
const DEMO_PASSWORD = 'Password123';

test.describe('internet Login', () => {
    test('successful login opens the inventory', async ({ page }) => {
        const loginPage = new PractiseAutomation(page);
        await loginPage.goto();
     await expect(page).toHaveURL(/logged-in-successfully/);

        await expect(page.locator('h1'))
  .toHaveText('Logged In Successfully');;
    });
});

