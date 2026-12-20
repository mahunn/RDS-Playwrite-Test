import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { RdsFacultyDashboardPage } from './RdsFacultyDashboardPage';
import { RdsStudentLandingPage } from './RdsStudentLandingPage';
import { RdsChairmanHomePage } from './RdsChairmanHomePage';

export class RdsLoginPage extends BasePage {
  readonly brandLogo: Locator;
  readonly brandHeading: Locator;
  readonly usernameInput: Locator;
  readonly nextButton: Locator;
  readonly welcomeHeading: Locator;
  readonly usernameDisplay: Locator;
  readonly passwordInput: Locator;
  readonly twoFaInput: Locator;
  readonly loginButton: Locator;
  readonly takeoverYesButton: Locator;
  readonly alertBanner: Locator;
  readonly forgotPasswordLink: Locator;
  readonly serverTime: Locator;

  constructor(page: Page) {
    super(page);

    this.brandLogo = this.page.locator('.auth-brand__seal, [alt*="Portal home"]').or(this.page.getByText(/^RDS$/i)).first();
    this.brandHeading = this.page
      .getByRole('heading', { name: /NSU Portal : Login|North South University|RDS/i })
      .or(this.page.locator('.auth-brand__title'))
      .or(this.page.getByText(/NSU Portal : Login/i))
      .or(this.page.getByText(/^RDS$/i))
      .first();

    // Step 1: Username & Next (supports both /rds/ and /rds_advising/)
    this.usernameInput = this.page
      .getByRole('textbox', { name: /enter your username/i })
      .or(this.page.getByLabel(/^Username$/i))
      .or(this.page.getByPlaceholder(/Please enter your username/i))
      .or(this.page.getByRole('textbox', { name: /NSU ID|username/i }))
      .or(this.page.locator('#UserName, input[name="username"]'))
      .first();
    this.nextButton = this.page
      .getByRole('button', { name: /^Next$/i })
      .or(this.page.locator('button[type="submit"][name="commit"], [data-auth-submit]').filter({ hasText: /next/i }))
      .first();

    // Step 2: Password & Login
    this.welcomeHeading = this.page
      .getByRole('heading', { name: /^Welcome$/i })
      .or(this.page.locator('.auth-brand__title, .auth-help__title'))
      .or(this.page.getByText(/^Welcome$/i))
      .first();
    this.usernameDisplay = this.page
      .locator('.auth-field__value, [title="Change Username"], .welcome-user, .user-id, [data-user-id]')
      .or(this.page.getByText(/^\d{7,10}$/))
      .first();
    this.passwordInput = this.page
      .getByRole('textbox', { name: /enter your password/i })
      .or(this.page.getByLabel(/^Password$/i))
      .or(this.page.getByPlaceholder(/Please enter your password/i))
      .or(this.page.getByPlaceholder(/enter (your )?password/i))
      .or(this.page.locator('input[type="password"], #password, #UserPassword, input[name="password"]'))
      .first();
    this.twoFaInput = this.page
      .getByPlaceholder(/enter (authentication code|verification code|2fa)/i)
      .or(this.page.locator('#twofa, input[name="twofa"], input[name="otp"]'))
      .first();
    this.loginButton = this.page
      .getByRole('button', { name: /^Login$/i })
      .or(this.page.locator('#login-submit-btn, button[name="commit"][value="Login"]'))
      .first();
    this.takeoverYesButton = this.page
      .getByRole('button', { name: /^Yes$/i })
      .or(this.page.locator('#btnYes, button[name="btnYes"], [data-confirm-takeover]'))
      .first();
    this.alertBanner = this.page.getByRole('alert');

    // Footer & Auxiliary elements
    this.forgotPasswordLink = this.page
      .getByRole('link', { name: /Forgot (your )?password\??/i })
      .or(this.page.locator('a[href*="forgetPassword"]'))
      .or(this.page.getByText(/Forgot (your )?password\??/i))
      .first();
    this.serverTime = this.page
      .getByText(/Current Server Time:/i)
      .or(this.page.locator('[data-auth-clock], .auth-meta__time, #txt, time'))
      .first();
  }

  async goto(): Promise<void> {
    await this.page.goto('');
    await this.waitForReady();
  }

  async enterUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.nextButton.click();

    // Fast-fail if server rejects username at Step 1 instead of silently waiting for password
    const errorAlert = this.page
      .locator('[data-auth-field-error], #UserName-error, .auth-field__error, #error_msg, .alert-danger')
      .filter({ hasText: /\S+/ })
      .first();

    const outcome = await Promise.race([
      this.passwordInput.waitFor({ state: 'visible', timeout: 7000 }).then(() => 'password_visible' as const),
      errorAlert.waitFor({ state: 'visible', timeout: 7000 }).then(() => 'error_shown' as const),
    ]).catch(() => 'timeout' as const);

    if (outcome === 'error_shown') {
      const errorMsg = (await errorAlert.innerText()).trim();
      throw new Error(`RDS Login rejected username "${username}": ${errorMsg}`);
    }

    if (outcome === 'timeout') {
      // In case of latency, perform standard wait for password visibility
      await this.passwordInput.waitFor({ state: 'visible' });
    }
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

    // If duplicate session takeover prompt appears (either via modal or confirmTakeover route)
    try {
      const reachedTakeover = await Promise.race([
        this.page.waitForURL(/confirmTakeover/, { timeout: 2500 }).then(() => true).catch(() => false),
        this.takeoverYesButton.waitFor({ state: 'visible', timeout: 2500 }).then(() => true).catch(() => false),
      ]);

      if (reachedTakeover || this.page.url().includes('confirmTakeover') || (await this.takeoverYesButton.isVisible())) {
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
