import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RdsChairmanSectionSeatPage extends BasePage {
  readonly pageHeading: Locator;
  readonly semesterSelect: Locator;
  readonly courseInput: Locator;
  readonly sectionInput: Locator;
  readonly searchButton: Locator;
  readonly policyBanner: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly increaseSeatInput: Locator;
  readonly newCapacityInput: Locator;
  readonly requestByInput: Locator;
  readonly saveButton: Locator;
  readonly verificationDialog: Locator;
  readonly verificationDialogHeading: Locator;
  readonly emailRadio: Locator;
  readonly smsRadio: Locator;
  readonly sendCodeButton: Locator;
  readonly cancelDialogButton: Locator;
  readonly closeDialogButton: Locator;
  readonly alertMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: 'Section Seat Capacity (Section Wise)' });
    this.semesterSelect = page.getByLabel('Semester');
    this.courseInput = page.getByRole('textbox', { name: 'Course' });
    this.sectionInput = page.getByRole('spinbutton', { name: 'Section' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.policyBanner = page.getByText(/At most 45 seats for this course/i);
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');
    this.increaseSeatInput = page.locator('table tbody tr').first().locator('input[name^="increase"]');
    this.newCapacityInput = page.locator('table tbody tr').first().locator('td').nth(8).locator('input');
    this.requestByInput = page.locator('table tbody tr').first().locator('td').nth(9).locator('input');
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true });

    this.verificationDialog = page.getByRole('dialog', { name: 'Get a verification code' });
    this.verificationDialogHeading = this.verificationDialog.getByRole('heading', { name: 'Get a verification code' });
    this.emailRadio = this.verificationDialog.getByRole('radio', { name: 'Email' });
    this.smsRadio = this.verificationDialog.getByRole('radio', { name: 'SMS' });
    this.sendCodeButton = this.verificationDialog.getByRole('button', { name: 'Send code' });
    this.cancelDialogButton = this.verificationDialog.getByRole('button', { name: 'Cancel' });
    this.closeDialogButton = this.verificationDialog.getByRole('button', { name: 'Close' });
    this.alertMessage = page.locator('.alert, [role="alert"], .toast, .swal2-popup').first();
  }

  async goto(): Promise<void> {
    await this.page.goto('index.php/faculty/chairman/sectionSeat');
    await this.waitForReady();
  }

  async searchSection(courseCode: string, section: string): Promise<void> {
    await this.courseInput.fill(courseCode);
    await this.sectionInput.fill(section);
    await this.searchButton.click();
    await this.waitForReady();
  }

  async setIncreaseSeats(delta: string, requestBy?: string): Promise<void> {
    await this.increaseSeatInput.fill(delta);
    await this.increaseSeatInput.dispatchEvent('change');
    if (requestBy !== undefined) {
      await this.requestByInput.fill(requestBy);
    }
  }

  async clickSave(): Promise<void> {
    await this.saveButton.click();
  }

  async cancelOtpDialog(): Promise<void> {
    await this.cancelDialogButton.click();
  }
}
