import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/OrangehrmLogin';

const DEMO_USER = ' Admin';
const DEMO_PASSWORD = 'admin123'
test.describe('demo.orangehrmlive.com', () => {
  test('successful login opens the inventory', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(DEMO_USER, DEMO_PASSWORD);

    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })
).toBeVisible();
        
  });
})
