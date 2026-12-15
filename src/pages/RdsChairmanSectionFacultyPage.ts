import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RdsChairmanSectionFacultyPage extends BasePage {
  readonly pageHeading: Locator;
  readonly semesterSelect: Locator;
  readonly courseInput: Locator;
  readonly sectionInput: Locator;
  readonly searchButton: Locator;
  readonly policyBanner: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly firstRowFacultyCombobox: Locator;
  readonly select2SearchInput: Locator;
  readonly select2Options: Locator;
  readonly saveButton: Locator;
  readonly verificationDialog: Locator;
  readonly emailRadio: Locator;
  readonly smsRadio: Locator;
  readonly sendCodeButton: Locator;
  readonly cancelDialogButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: 'Section Faculty' });
    this.semesterSelect = page.locator('#semesterCode');
    this.courseInput = page.locator('#courseCode');
    this.sectionInput = page.locator('#section');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.policyBanner = page.getByText(/Search the new faculty by initial or name/i);
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');
    this.firstRowFacultyCombobox = this.tableRows.first().getByRole('combobox').first();
    this.select2SearchInput = page.locator('.select2-container--open .select2-search__field');
    this.select2Options = page.locator('.select2-results__option');
    this.saveButton = page.getByRole('button', { name: 'Save', exact: true });

    this.verificationDialog = page.getByRole('dialog', { name: 'Get a verification code' });
    this.emailRadio = this.verificationDialog.getByRole('radio', { name: 'Email' });
    this.smsRadio = this.verificationDialog.getByRole('radio', { name: 'SMS' });
    this.sendCodeButton = this.verificationDialog.getByRole('button', { name: 'Send code' });
    this.cancelDialogButton = this.verificationDialog.getByRole('button', { name: 'Cancel' });
  }

  async goto(): Promise<void> {
    await this.page.goto('index.php/faculty/chairman/sectionFaculty');
    await this.waitForReady();
  }

  async searchCourse(courseCode: string, section?: string): Promise<void> {
    await this.courseInput.fill(courseCode);
    if (section !== undefined) {
      await this.sectionInput.fill(section);
    }
    await this.searchButton.click();
    await this.waitForReady();
  }

  async selectFirstRowFaculty(query: string): Promise<void> {
    await this.firstRowFacultyCombobox.click();
    await this.select2SearchInput.fill(query);
    await this.select2Options.filter({ hasNotText: /searching/i }).first().click();
  }

  async clickSave(): Promise<void> {
    await this.saveButton.click();
  }

  async cancelOtpDialog(): Promise<void> {
    await this.cancelDialogButton.click();
  }
}
