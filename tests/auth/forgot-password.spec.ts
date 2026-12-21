import { test, expect } from '../../src/fixtures/base';
import { RdsForgotPasswordPage } from '../../src/pages/RdsForgotPasswordPage';
import studentData from '../data/rds-student-data.json';

test.describe('Authentication > Forgot Password & OTP Protection', () => {
  test('1. Forgot password page loads and proceeds from username to verification step (dry-run) @smoke @auth', async ({
    page,
  }) => {
    const forgotPage = new RdsForgotPasswordPage(page);
    await forgotPage.goto();

    await expect(forgotPage.pageHeading).toBeVisible();
    await expect(forgotPage.usernameInput).toBeVisible();
    await expect(forgotPage.backLink).toBeVisible();
    await expect(forgotPage.nextButton).toBeVisible();
    if (await forgotPage.nextButton.isDisabled()) {
      await expect(forgotPage.nextButton).toBeDisabled();
    } else {
      const isRequired = await forgotPage.usernameInput.evaluate((el: HTMLInputElement) => el.required);
      expect(isRequired).toBe(true);
    }

    await forgotPage.usernameInput.fill(studentData.advisingStudent1.username);
    await expect(forgotPage.nextButton).toBeEnabled();
    await forgotPage.nextButton.click();
    await page.waitForLoadState('domcontentloaded');

    await expect(page).toHaveURL(/forgetPassword/);
  });

  test('2. Cannot access password update page directly without valid OTP verification @security @auth', async ({
    page,
  }) => {
    await page.goto('index.php/common/forgetPassword/updatePassword');
    await page.waitForLoadState('domcontentloaded');

    const updateFormVisible = await page.locator('#newPassword, input[name="newPassword"]').isVisible().catch(() => false);
    expect(updateFormVisible).toBe(false);
  });
});
