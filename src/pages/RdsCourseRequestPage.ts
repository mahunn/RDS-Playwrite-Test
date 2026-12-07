import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RdsCourseRequestPage extends BasePage {
  readonly pageHeading: Locator;
  readonly courseCombobox: Locator;
  readonly submitButton: Locator;
  readonly requestedCoursesHeading: Locator;
  readonly noRequestedCoursesMessage: Locator;
  readonly noOfferedCoursesMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: 'Course Request' });
    this.courseCombobox = page.getByRole('combobox', { name: 'Please select one' });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.requestedCoursesHeading = page.getByRole('heading', { name: 'Requested Courses:' });
    this.noRequestedCoursesMessage = page.getByText(/You have not requested any course today/i);
    this.noOfferedCoursesMessage = page.getByText(/No course is offered in this semester yet/i);
  }

  async goto(): Promise<void> {
    await this.page.goto('index.php/common/feedback/RequestCourse');
    await this.waitForReady();
  }
}
