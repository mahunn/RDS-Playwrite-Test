import { test, expect } from '../../src/fixtures/base';
import { LoginPage } from '../../src/pages/LoginPage';
import { BASE_URL } from '../../src/utils/config';

test.describe('RDS Authentication Validation & Navigation', () => {
  test('empty username keeps NEXT button disabled @validation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await expect(loginPage.usernameInput).toBeEmpty();
    await expect(loginPage.nextButton).toBeDisabled();

    // Verify URL does not navigate away
    await expect(page).toHaveURL(new RegExp(BASE_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  });

  test('navigates to forgot password page @navigation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.forgotPasswordLink.click();
    await page.waitForLoadState('domcontentloaded');

    // Verify destination URL
    await expect(page).toHaveURL(/forgetPassword/);
  });
});
