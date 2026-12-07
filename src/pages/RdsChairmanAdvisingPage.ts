import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RdsChairmanAdvisingPage extends BasePage {
  readonly pageHeading: Locator;
  readonly studentIdInput: Locator;
  readonly goButton: Locator;
  readonly refreshButton: Locator;
  readonly courseSearchInput: Locator;
  readonly slipRegion: Locator;
  readonly slipSummary: Locator;
  readonly offeredCoursesRegion: Locator;
  readonly printButton: Locator;
  readonly saveButton: Locator;
  readonly saveAndPrintButton: Locator;
  readonly discardButton: Locator;
  readonly feedbackPopup: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: 'Advising Window' });
    this.studentIdInput = page.getByRole('textbox', { name: /Student ID/i });
    this.goButton = page.getByRole('button', { name: 'Go' });
    this.refreshButton = page.getByRole('button', { name: 'Refresh' });
    this.courseSearchInput = page.getByRole('searchbox', { name: 'Find an offered course' });
    this.slipRegion = page.getByRole('region', { name: /Advising slip/i });
    this.slipSummary = this.slipRegion.getByText(/\d+ courses,\s*[\d.]+\s*credits/i);
    this.offeredCoursesRegion = page.getByRole('region', { name: 'Offered courses' });
    this.printButton = this.slipRegion.getByRole('button', { name: 'Print', exact: true });
    this.saveButton = this.slipRegion.getByRole('button', { name: 'Save', exact: true });
    this.saveAndPrintButton = this.slipRegion.getByRole('button', { name: 'Save & Print' });
    this.discardButton = this.slipRegion.getByRole('button', { name: 'Discard' });
    this.feedbackPopup = page.locator('[role="alert"], .swal2-popup, .alert, .modal.show').first();
  }

  async goto(): Promise<void> {
    await this.page.goto('index.php/faculty/chairman/advising');
    await this.waitForReady();
  }

  async openStudentAdvising(studentId: string): Promise<void> {
    await this.studentIdInput.fill(studentId);
    await this.goButton.click();
    await this.waitForReady();
  }

  async filterCourses(query: string): Promise<void> {
    await this.courseSearchInput.fill(query);
  }

  getSectionButton(sectionCode: string): Locator {
    return this.offeredCoursesRegion.getByRole('button', {
      name: new RegExp(`^${sectionCode.replace('.', '\\.')}\\b`, 'i'),
    });
  }

  getAboutSectionButton(sectionCode: string): Locator {
    return this.offeredCoursesRegion.getByRole('button', {
      name: new RegExp(`About\\s+${sectionCode.replace('.', '\\.')}`, 'i'),
    });
  }

  getSlipRemoveButton(sectionCode: string): Locator {
    return this.slipRegion.getByRole('button', {
      name: new RegExp(`Remove\\s+${sectionCode.replace('.', '\\.')}`, 'i'),
    });
  }
}
