import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RdsChairmanSectionCancellationPage extends BasePage {
  readonly pageHeading: Locator;
  readonly semesterSelect: Locator;
  readonly courseInput: Locator;
  readonly sectionInput: Locator;
  readonly searchButton: Locator;
  readonly policyBanner: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly cancelSectionButton: Locator;
  readonly verificationDialog: Locator;
  readonly emailRadio: Locator;
  readonly smsRadio: Locator;
  readonly sendCodeButton: Locator;
  readonly cancelDialogButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: 'Section Cancellation' });
    this.semesterSelect = page.locator('#semesterCode');
    this.courseInput = page.locator('#courseCode');
    this.sectionInput = page.locator('#section');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.policyBanner = page.getByText(/Cancel a section and its linked sections/i);
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');
    this.cancelSectionButton = page.getByRole('button', { name: 'Cancel Section' });

    this.verificationDialog = page.getByRole('dialog', { name: 'Get a verification code' });
    this.emailRadio = this.verificationDialog.getByRole('radio', { name: 'Email' });
    this.smsRadio = this.verificationDialog.getByRole('radio', { name: 'SMS' });
    this.sendCodeButton = this.verificationDialog.getByRole('button', { name: 'Send code' });
    this.cancelDialogButton = this.verificationDialog.getByRole('button', { name: 'Cancel' });
  }

  async goto(): Promise<void> {
    await this.page.goto('index.php/faculty/chairman/sectionCancel');
    await this.waitForReady();
  }

  async searchSection(courseCode: string, section: string): Promise<void> {
    await this.courseInput.fill(courseCode);
    await this.sectionInput.fill(section);
    await this.searchButton.click();
    await this.waitForReady();
  }

  async clickCancelSection(): Promise<void> {
    await this.cancelSectionButton.click();
  }

  async cancelOtpDialog(): Promise<void> {
    await this.cancelDialogButton.click();
  }
}
