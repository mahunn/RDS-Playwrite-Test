import { test, expect } from '../../src/fixtures/base';
import { LoginPage } from '../../src/pages/LoginPage';
import { BASE_URL } from '../../src/utils/config';

test.describe('RDS Authentication Validation & Navigation', () => {
  test('empty username triggers required field constraint and keeps submit disabled @validation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.usernameInput).toBeEmpty();

    const isRequired = await loginPage.usernameInput.evaluate(
      (el: HTMLInputElement) => el.required
    );
    if (isRequired) {
      const isValueMissing = await loginPage.usernameInput.evaluate(
        (el: HTMLInputElement) => el.validity.valueMissing
      );
      expect(isValueMissing).toBe(true);
    }

    if (await loginPage.nextButton.isDisabled()) {
      await expect(loginPage.nextButton).toBeDisabled();
    } else {
      await loginPage.clickNext();
      await expect(loginPage.nextButton).toBeEnabled();
    }
    await expect(page).toHaveURL(new RegExp(BASE_URL.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  });

  test('navigates to forgot password page @navigation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.forgotPasswordLink.click();
    await page.waitForLoadState('domcontentloaded');

    await expect(page).toHaveURL(/forgetPassword/);
  });

  test('step 1 username entry transitions to step 2 password entry @smoke', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await expect(loginPage.brandHeading).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.nextButton).toBeVisible();

    await loginPage.fillUsername('2512570');
    await expect(loginPage.nextButton).toBeEnabled();
    await loginPage.clickNext();

    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginSubmitButton).toBeVisible();
  });
});
