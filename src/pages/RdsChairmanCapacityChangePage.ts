import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RdsChairmanCapacityChangePage extends BasePage {
  readonly pageHeading: Locator;
  readonly semesterSelect: Locator;
  readonly courseInput: Locator;
  readonly sectionInput: Locator;
  readonly searchButton: Locator;
  readonly policyBanner: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly capacityInputs: Locator;
  readonly saveButton: Locator;
  readonly verificationDialog: Locator;
  readonly emailRadio: Locator;
  readonly smsRadio: Locator;
  readonly sendCodeButton: Locator;
  readonly cancelDialogButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: 'Section Capacity Change (Course Wise)' });
    this.semesterSelect = page.getByLabel('Semester');
    this.courseInput = page.getByRole('textbox', { name: 'Course' });
    this.sectionInput = page.getByRole('spinbutton', { name: 'Section' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.policyBanner = page.getByText(/At most 45 seats for this course/i);
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');
    this.capacityInputs = page.locator('table tbody tr input[type="number"]');
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true });

    this.verificationDialog = page.getByRole('dialog', { name: 'Get a verification code' });
    this.emailRadio = this.verificationDialog.getByRole('radio', { name: 'Email' });
    this.smsRadio = this.verificationDialog.getByRole('radio', { name: 'SMS' });
    this.sendCodeButton = this.verificationDialog.getByRole('button', { name: 'Send code' });
    this.cancelDialogButton = this.verificationDialog.getByRole('button', { name: 'Cancel' });
  }

  async goto(): Promise<void> {
    await this.page.goto('index.php/faculty/chairman/capacityChange');
    await this.waitForReady();
  }

  async openCourse(semesterCode: string, courseCode: string): Promise<void> {
    await this.page.goto(
      `index.php/faculty/chairman/capacityChange?semesterCode=${semesterCode}&courseCode=${courseCode}`
    );
    await this.waitForReady();
  }

  async searchCourse(courseCode: string): Promise<void> {
    await this.courseInput.fill(courseCode);
    await this.searchButton.click();
    await this.waitForReady();
  }

  async clickSave(): Promise<void> {
    await this.saveButton.click();
  }

  async cancelOtpDialog(): Promise<void> {
    await this.cancelDialogButton.click();
  }
}
