import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // Step 1: Username & Portal Elements
  readonly brandLogo: Locator;
  readonly brandHeading: Locator;
  readonly brandSubtitle: Locator;
  readonly usernameInput: Locator;
  readonly nextButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly serverTime: Locator;

  // Step 2: Password & Authentication Elements
  readonly welcomeHeading: Locator;
  readonly usernameDisplay: Locator;
  readonly passwordInput: Locator;
  readonly loginSubmitButton: Locator;
  readonly sessionOverrideYesButton: Locator;

  constructor(page: Page) {
    super(page);

    this.brandLogo = page.locator('.auth-brand__seal, [alt*="Portal home"]').or(page.getByText(/^RDS$/i)).first();
    this.brandHeading = page
      .getByRole('heading', { name: /NSU Portal : Login|North South University|RDS/i })
      .or(page.locator('.auth-brand__title'))
      .or(page.getByText(/NSU Portal : Login/i))
      .or(page.getByText(/^RDS$/i))
      .first();
    this.brandSubtitle = page
      .getByText(/Online (Advising )?Portal \(RDS\)/i)
      .or(page.locator('.auth-brand__subtitle'))
      .or(page.getByText(/NSU Portal : Login/i))
      .first();

    // Step 1 locators (supports both /rds/ and /rds_advising/)
    this.usernameInput = page
      .getByRole('textbox', { name: /enter your username/i })
      .or(page.getByLabel(/^Username$/i))
      .or(page.getByPlaceholder(/Please enter your username/i))
      .or(page.getByRole('textbox', { name: /NSU ID|username/i }))
      .or(page.locator('#UserName, input[name="username"]'))
      .first();
    this.nextButton = page
      .getByRole('button', { name: /^Next$/i })
      .or(page.locator('button[type="submit"][name="commit"], [data-auth-submit]').filter({ hasText: /next/i }))
      .first();

    // Step 2 locators
    this.welcomeHeading = page
      .getByRole('heading', { name: /^Welcome$/i })
      .or(page.locator('.auth-brand__title, .auth-help__title'))
      .or(page.getByText(/^Welcome$/i))
      .first();
    this.usernameDisplay = page
      .locator('.auth-field__value, [title="Change Username"], .welcome-user, .user-id, [data-user-id]')
      .or(page.getByText(/^\d{7,10}$/))
      .first();
    this.passwordInput = page
      .getByRole('textbox', { name: /enter your password/i })
      .or(page.getByLabel(/^Password$/i))
      .or(page.getByPlaceholder(/Please enter your password/i))
      .or(page.getByPlaceholder(/enter (your )?password/i))
      .or(page.locator('input[type="password"], #password, #UserPassword, input[name="password"]'))
      .first();
    this.loginSubmitButton = page.locator('#login-submit-btn, button[name="commit"][value="Login"]').or(page.getByRole('button', { name: /^login$/i })).first();

    // Footer & Auxiliary elements (prioritize route/data attributes)
    this.forgotPasswordLink = page.locator('a[href*="forgetPassword"]').or(page.getByRole('link', { name: /Forgot/i })).first();
    this.serverTime = page.locator('[data-auth-clock], .auth-meta__time, #txt').first();

    // Session takeover (prioritize ID/attributes)
    this.sessionOverrideYesButton = page.locator('#btnYes, button[name="btnYes"], [data-confirm-takeover]').or(page.getByRole('button', { name: /^Yes$/i })).first();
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
    await this.passwordInput.waitFor({ state: 'visible' });
    await this.fillPassword(password);
    await Promise.all([
      this.page.waitForURL((url) => !url.toString().includes('common/login/preLogin'), { timeout: 15000 }).catch(() => {}),
      this.loginSubmitButton.click(),
    ]);
    await this.waitForReady();

    try {
      const reachedTakeover = await Promise.race([
        this.page.waitForURL(/confirmTakeover/, { timeout: 2500 }).then(() => true).catch(() => false),
        this.sessionOverrideYesButton.waitFor({ state: 'visible', timeout: 2500 }).then(() => true).catch(() => false),
      ]);

      if (reachedTakeover || this.page.url().includes('confirmTakeover') || (await this.sessionOverrideYesButton.isVisible())) {
        await this.sessionOverrideYesButton.waitFor({ state: 'visible', timeout: 5000 });
        await Promise.all([
          this.page.waitForURL((url) => !url.toString().includes('confirmTakeover'), { timeout: 15000 }).catch(() => {}),
          this.sessionOverrideYesButton.click(),
        ]);
        await this.waitForReady();
      }
    } catch {
      // Continue if no session override prompt appears
    }
  }
}
