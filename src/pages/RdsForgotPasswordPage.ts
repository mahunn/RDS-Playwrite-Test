import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RdsForgotPasswordPage extends BasePage {
  readonly pageHeading: Locator;
  readonly usernameInput: Locator;
  readonly backLink: Locator;
  readonly nextButton: Locator;
  readonly alertBanner: Locator;
  readonly verificationHeading: Locator;
  readonly otpInput: Locator;
  readonly newPasswordInput: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page
      .getByRole('heading', { name: /Forgot Your Password/i })
      .or(page.getByText(/Forgot Your Password/i))
      .first();
    this.usernameInput = page.getByRole('textbox', { name: /enter your username/i });
    this.backLink = page.getByRole('link', { name: 'BACK' });
    this.nextButton = page.getByRole('button', { name: /next/i });
    this.alertBanner = page.locator('[role="alert"], .alert').first();
    this.verificationHeading = page.getByRole('heading', { name: /verification|reset|otp/i });
    this.otpInput = page.getByPlaceholder(/otp|code/i).first();
    this.newPasswordInput = page.getByPlaceholder(/new password/i).first();
  }

  async goto(): Promise<void> {
    await this.page.goto('index.php/common/forgetPassword');
    await this.waitForReady();
  }

  async submitUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.nextButton.click();
    await this.waitForReady();
  }
}
