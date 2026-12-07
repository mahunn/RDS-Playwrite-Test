import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly nextButton: Locator;
  readonly brandHeading: Locator;
  readonly forgotPasswordLink: Locator;
  readonly serverTime: Locator;

  readonly passwordInput: Locator;
  readonly loginSubmitButton: Locator;
  readonly sessionOverrideYesButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page
      .getByRole('textbox', { name: /enter your username/i })
      .or(page.getByPlaceholder('Please enter your username'))
      .first();
    this.nextButton = page.getByRole('button', { name: /next/i });
    this.brandHeading = page.getByRole('heading', { name: /RDS|North South University/i }).first();
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot your password?' }).first();
    this.serverTime = page.locator('#txt, time').first();
    this.passwordInput = page
      .getByRole('textbox', { name: /enter your password/i })
      .or(page.getByPlaceholder('Please enter your password'))
      .first();
    this.loginSubmitButton = page.getByRole('button', { name: /login/i });
    this.sessionOverrideYesButton = page.getByRole('button', { name: /yes/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('');
    await this.waitForReady();
  }

  async fillUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  async clickNext(): Promise<void> {
    await this.nextButton.click();
    await this.waitForReady();
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickLogin(): Promise<void> {
    await this.loginSubmitButton.click();
    await this.waitForReady();
  }

  async login(username: string, password: string): Promise<void> {
    await this.fillUsername(username);
    await this.clickNext();
    await this.fillPassword(password);
    await this.clickLogin();

    try {
      if (await this.sessionOverrideYesButton.waitFor({ state: 'visible', timeout: 3000 }).then(() => true).catch(() => false)) {
        await this.sessionOverrideYesButton.click();
        await this.waitForReady();
      }
    } catch {
      // Continue if no session override prompt appears
    }
  }
}
