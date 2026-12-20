import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RdsChairmanPrerequisiteExemptionPage extends BasePage {
  readonly pageHeading: Locator;
  readonly courseCodeInput: Locator;
  readonly searchButton: Locator;
  readonly courseHeading: Locator;
  readonly prerequisitesText: Locator;
  readonly emptyExemptionsNotice: Locator;
  readonly studentIdsTextarea: Locator;
  readonly saveButton: Locator;
  readonly verificationDialog: Locator;
  readonly emailRadio: Locator;
  readonly smsRadio: Locator;
  readonly sendCodeButton: Locator;
  readonly cancelDialogButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: 'Prerequisite Exemption' });
    this.courseCodeInput = page.locator('#courseCode');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.courseHeading = page.locator('h2, h3, strong').filter({ hasText: /–/ }).first();
    this.prerequisitesText = page.getByText(/Prerequisites:/i);
    this.emptyExemptionsNotice = page.getByText(/No student is exempted from this course yet/i);
    this.studentIdsTextarea = page.locator('#add');
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true });

    this.verificationDialog = page.getByRole('dialog', { name: 'Get a verification code' });
    this.emailRadio = this.verificationDialog.getByRole('radio', { name: 'Email' });
    this.smsRadio = this.verificationDialog.getByRole('radio', { name: 'SMS' });
    this.sendCodeButton = this.verificationDialog.getByRole('button', { name: 'Send code' });
    this.cancelDialogButton = this.verificationDialog.getByRole('button', { name: 'Cancel' });
  }

  async goto(): Promise<void> {
    await this.page.goto('index.php/faculty/chairman/prereqExempt');
    await this.waitForReady();
  }

  async searchCourse(courseCode: string): Promise<void> {
    await this.courseCodeInput.fill(courseCode);
    await this.searchButton.click();
    await this.waitForReady();
  }

  async enterStudentIds(ids: string): Promise<void> {
    await this.studentIdsTextarea.fill(ids);
  }

  async clickSave(): Promise<void> {
    await this.saveButton.click();
  }

  async cancelOtpDialog(): Promise<void> {
    await this.cancelDialogButton.click();
  }
}
