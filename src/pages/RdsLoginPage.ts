import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { RdsFacultyDashboardPage } from './RdsFacultyDashboardPage';
import { RdsStudentLandingPage } from './RdsStudentLandingPage';
import { RdsChairmanHomePage } from './RdsChairmanHomePage';

export class RdsLoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly nextButton: Locator;
  readonly passwordInput: Locator;
  readonly twoFaInput: Locator;
  readonly loginButton: Locator;
  readonly takeoverYesButton: Locator;
  readonly alertBanner: Locator;
  readonly forgotPasswordLink: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = this.page.getByRole('textbox', { name: /enter your username/i });
    this.nextButton = this.page.getByRole('button', { name: /next/i });
    this.passwordInput = this.page
      .getByRole('textbox', { name: /enter your password/i })
      .or(this.page.getByPlaceholder(/enter your password/i))
      .first();
    this.twoFaInput = this.page.getByPlaceholder(/enter authentication code/i);
    this.loginButton = this.page.getByRole('button', { name: /login/i });
    this.takeoverYesButton = this.page.getByRole('button', { name: /yes/i });
    this.alertBanner = this.page.getByRole('alert');
    this.forgotPasswordLink = this.page.getByRole('link', { name: /forgot your password\?/i }).first();
  }

  async goto(): Promise<void> {
    await this.page.goto('');
    await this.waitForReady();
  }

  async enterUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.nextButton.click();
    await this.passwordInput.waitFor({ state: 'visible' });
  }

  async enterPasswordAndSubmit(password: string, twofaCode?: string): Promise<void> {
    await this.passwordInput.fill(password);
    if (twofaCode !== undefined && (await this.twoFaInput.isVisible())) {
      await this.twoFaInput.fill(twofaCode);
    }
    await Promise.all([
      this.page.waitForURL((url) => !url.toString().includes('common/login/preLogin'), { timeout: 15000 }).catch(() => {}),
      this.loginButton.click(),
    ]);
    await this.waitForReady();

    // If already logged in on another device/browser, confirm session takeover
    try {
      const takeoverVisible =
        this.page.url().includes('confirmTakeover') ||
        (await this.takeoverYesButton
          .waitFor({ state: 'visible', timeout: 2500 })
          .then(() => true)
          .catch(() => false));
      if (takeoverVisible) {
        await this.takeoverYesButton.waitFor({ state: 'visible', timeout: 5000 });
        await Promise.all([
          this.page.waitForURL((url) => !url.toString().includes('confirmTakeover'), { timeout: 15000 }).catch(() => {}),
          this.takeoverYesButton.click(),
        ]);
        await this.waitForReady();
      }
    } catch {
      // Continue if no takeover prompt appears
    }
  }

  async loginAsFaculty(user: { username: string; password: string }): Promise<RdsFacultyDashboardPage> {
    await this.enterUsername(user.username);
    await this.enterPasswordAndSubmit(user.password);
    return new RdsFacultyDashboardPage(this.page);
  }

  async loginAsChairman(user: { username: string; password: string }): Promise<RdsChairmanHomePage> {
    await this.enterUsername(user.username);
    await this.enterPasswordAndSubmit(user.password);
    return new RdsChairmanHomePage(this.page);
  }

  async loginAsStudent(user: {
    username: string;
    password: string;
    twofaCode?: string;
  }): Promise<RdsStudentLandingPage> {
    await this.enterUsername(user.username);
    await this.enterPasswordAndSubmit(user.password, user.twofaCode);
    return new RdsStudentLandingPage(this.page);
  }

  async loginAs(user: { username: string; password: string }): Promise<RdsFacultyDashboardPage> {
    return this.loginAsFaculty(user);
  }
}
