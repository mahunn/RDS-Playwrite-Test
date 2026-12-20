import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RdsChairmanCourseDemandPage extends BasePage {
  readonly pageHeading: Locator;
  readonly summaryBanner: Locator;
  readonly requestDateSelect: Locator;
  readonly showButton: Locator;
  readonly searchInput: Locator;
  readonly showAllStudentsButtons: Locator;
  readonly emptyNotice: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: 'Course Demand' });
    this.summaryBanner = page.getByText(/\d+\s+requests?\s+for\s+\d+\s+courses?/i).first();
    this.requestDateSelect = page.locator('#creq-date');
    this.showButton = page.getByRole('button', { name: 'Show', exact: true });
    this.searchInput = page.locator('#creq-search');
    this.showAllStudentsButtons = page.getByRole('button', { name: /Show all \d+ students/i });
    this.emptyNotice = page.getByText(/No course has been requested/i);
  }

  async goto(): Promise<void> {
    await this.page.goto('index.php/faculty/chairman/courseRequest');
    await this.waitForReady();
  }

  async filterByQuery(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }

  async selectDateAndShow(optionIndex: number): Promise<void> {
    const val = await this.requestDateSelect.locator('option').nth(optionIndex).getAttribute('value');
    if (val !== null) {
      await this.requestDateSelect.selectOption(val);
      await this.showButton.click();
      await this.waitForReady();
    }
  }
}
