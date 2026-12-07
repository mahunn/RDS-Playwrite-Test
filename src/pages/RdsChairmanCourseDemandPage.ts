import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RdsChairmanCourseDemandPage extends BasePage {
  readonly pageHeading: Locator;
  readonly summaryText: Locator;
  readonly emptyNotice: Locator;
  readonly demandTable: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: 'Course Demand' });
    this.summaryText = page.getByText(/\d+ requests for \d+ courses/i);
    this.emptyNotice = page.getByText(/No course has been requested today/i);
    this.demandTable = page.locator('table').first();
  }

  async goto(): Promise<void> {
    await this.page.goto('index.php/faculty/chairman/courseRequest');
    await this.waitForReady();
  }
}
