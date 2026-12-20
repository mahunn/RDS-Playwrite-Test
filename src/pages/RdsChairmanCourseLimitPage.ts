import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RdsChairmanCourseLimitPage extends BasePage {
  readonly pageHeading: Locator;
  readonly studentIdInput: Locator;
  readonly searchButton: Locator;
  readonly policyBanner: Locator;
  readonly studentTableHeaders: Locator;
  readonly studentTableRow: Locator;
  readonly currentLimitCell: Locator;
  readonly maxCourseInput: Locator;
  readonly maxCreditInput: Locator;
  readonly saveButton: Locator;
  readonly verificationDialog: Locator;
  readonly emailRadio: Locator;
  readonly smsRadio: Locator;
  readonly sendCodeButton: Locator;
  readonly cancelDialogButton: Locator;
  readonly sessionExpiredMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: /Course & Credit Limit/i });
    this.studentIdInput = page.getByRole('textbox', { name: /Student ID/i });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.policyBanner = page.getByText(/At most 15 courses and 35 credits/i);
    this.studentTableHeaders = page.locator('table thead th');
    this.studentTableRow = page.locator('table tbody tr').first();
    this.currentLimitCell = this.studentTableRow.locator('td').nth(7);
    this.maxCourseInput = page.getByRole('spinbutton', { name: 'Max Course' });
    this.maxCreditInput = page.getByRole('spinbutton', { name: 'Max Credit' });
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true });

    this.verificationDialog = page.getByRole('dialog', { name: 'Get a verification code' });
    this.emailRadio = this.verificationDialog.getByRole('radio', { name: 'Email' });
    this.smsRadio = this.verificationDialog.getByRole('radio', { name: 'SMS' });
    this.sendCodeButton = this.verificationDialog.getByRole('button', { name: 'Send code' });
    this.cancelDialogButton = this.verificationDialog.getByRole('button', { name: 'Cancel' });
    this.sessionExpiredMessage = page.getByText(/Your session has expired/i);
  }

  async goto(): Promise<void> {
    await this.page.goto('index.php/faculty/chairman/courseLimit');
    await this.waitForReady();
  }

  async searchStudent(studentId: string): Promise<void> {
    await this.studentIdInput.fill(studentId);
    await this.searchButton.click();
    await this.waitForReady();
  }

  async setLimits(maxCourses: string, maxCredits: string): Promise<void> {
    await this.maxCourseInput.fill(maxCourses);
    await this.maxCreditInput.fill(maxCredits);
  }

  async clickSave(): Promise<void> {
    await this.saveButton.click();
  }

  async cancelOtpDialog(): Promise<void> {
    await this.cancelDialogButton.click();
  }
}
