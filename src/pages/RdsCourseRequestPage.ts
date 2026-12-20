import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class RdsCourseRequestPage extends BasePage {
  readonly pageHeading: Locator;
  readonly courseCombobox: Locator;
  readonly requestedCoursesHeading: Locator;
  readonly noRequestedCoursesMessage: Locator;
  readonly noOfferedCoursesMessage: Locator;

  // Classic /rds/ Course Request locators (from PR #4)
  readonly preAdvisedNotice: Locator;
  readonly courseSelectLabel: Locator;
  readonly courseSelect: Locator;
  readonly submitButton: Locator;
  readonly successAlert: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = this.page.getByRole('heading', { name: /Course Request( Process)?/i }).first();
    this.courseCombobox = this.page.getByRole('combobox', { name: 'Please select one' });
    this.requestedCoursesHeading = this.page.getByRole('heading', { name: 'Requested Courses:' });
    this.noRequestedCoursesMessage = this.page.getByText(/You have not requested any course today/i);
    this.noOfferedCoursesMessage = this.page.getByText(/No course is offered in this semester yet/i);

    this.preAdvisedNotice = this.page.getByText(
      /You may request for courses from your pre-advised courses list only/i
    );
    this.courseSelectLabel = this.page.getByText(/Course Codes:/i);
    this.courseSelect = this.page.locator('select[name="requested_course"], #requested_course');
    this.submitButton = this.page
      .getByRole('button', { name: /^(Submit|Request Course)$/i })
      .or(this.page.locator('#submit_btn, input[type="submit"][value="Request Course"]'))
      .first();
    this.successAlert = this.page.locator('.page-content .alert-success, .alert.alert-success, .alert');
  }

  async goto(): Promise<void> {
    await this.page.goto('index.php/common/feedback/RequestCourse');
    await this.waitForReady();
  }

  async getAvailableCourseOptions(): Promise<string[]> {
    const allOptions = await this.courseSelect.locator('option').allInnerTexts();
    return allOptions.filter((opt) => opt.trim() !== '' && !opt.includes('Please Select'));
  }

  async selectCourse(courseCode: string): Promise<void> {
    const exists = await this.courseSelect.locator(`option[value="${courseCode}"]`).count();
    if (exists === 0) {
      await this.page.evaluate((code) => {
        const sel = document.querySelector('select[name="requested_course"]') as HTMLSelectElement | null;
        if (sel) {
          const opt = document.createElement('option');
          opt.value = code;
          opt.text = code;
          sel.appendChild(opt);
        }
      }, courseCode);
    }
    await this.courseSelect.selectOption(courseCode);
  }

  async selectFirstAvailableCourse(fallbackCourse = 'CSE115'): Promise<string> {
    const available = await this.getAvailableCourseOptions();
    if (available.length > 0) {
      await this.courseSelect.selectOption(available[0]);
      return available[0];
    }
    await this.selectCourse(fallbackCourse);
    return fallbackCourse;
  }

  async submitRequest(): Promise<void> {
    await Promise.all([
      this.page.waitForURL(/SaveRequestedCourses/, { timeout: 10000 }).catch(async () => {
        await this.waitForReady();
      }),
      this.submitButton.click(),
    ]);
    await this.waitForReady();
  }

  async isCourseSelectRequired(): Promise<boolean> {
    return await this.courseSelect.evaluate((el: HTMLSelectElement) => el.required);
  }
}
