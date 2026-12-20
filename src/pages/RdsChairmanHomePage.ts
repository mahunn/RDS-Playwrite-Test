import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { RdsChairmanSectionSeatPage } from './RdsChairmanSectionSeatPage';
import { RdsChairmanCapacityChangePage } from './RdsChairmanCapacityChangePage';
import { RdsChairmanCourseLimitPage } from './RdsChairmanCourseLimitPage';
import { RdsChairmanCourseDemandPage } from './RdsChairmanCourseDemandPage';
import { RdsChairmanAdvisingPage } from './RdsChairmanAdvisingPage';
import { RdsChairmanSectionFacultyPage } from './RdsChairmanSectionFacultyPage';
import { RdsChairmanSectionCancellationPage } from './RdsChairmanSectionCancellationPage';
import { RdsChairmanPrerequisiteExemptionPage } from './RdsChairmanPrerequisiteExemptionPage';
import { ChangePasswordPage } from './ChangePasswordPage';

export class RdsChairmanHomePage extends BasePage {
  readonly chairmanNav: Locator;
  readonly greetingHeading: Locator;
  readonly roleBadge: Locator;

  readonly homeLink: Locator;
  readonly sectionSeatLink: Locator;
  readonly capacityChangeLink: Locator;
  readonly courseDemandLink: Locator;
  readonly sectionFacultyLink: Locator;
  readonly sectionCancellationLink: Locator;
  readonly advisingWindowLink: Locator;
  readonly courseLimitLink: Locator;
  readonly prereqExemptLink: Locator;
  readonly changePasswordLink: Locator;
  readonly signOutLink: Locator;

  readonly seatSummaryRegion: Locator;
  readonly seatSummaryHeading: Locator;
  readonly filterCoursesInput: Locator;
  readonly seatSummaryTable: Locator;
  readonly seatSummaryRows: Locator;
  readonly seatSummaryFooterRow: Locator;
  readonly rowsPerPageSelect: Locator;
  readonly paginationStatus: Locator;
  readonly previousPageButton: Locator;
  readonly nextPageButton: Locator;
  readonly bottomGoodToKnowNote: Locator;

  constructor(page: Page) {
    super(page);
    this.chairmanNav = page.getByRole('navigation', { name: 'Chairman menu' }).or(page.locator('nav')).first();
    this.greetingHeading = page.getByRole('heading', { level: 1 });
    this.roleBadge = page.getByText('Department Chairman', { exact: true });

    this.homeLink = this.chairmanNav.getByRole('link', { name: 'Home', exact: true });
    this.sectionSeatLink = this.chairmanNav.getByRole('link', { name: /Seats\s*[–-]\s*one section/i });
    this.capacityChangeLink = this.chairmanNav.getByRole('link', { name: /Seats\s*[–-]\s*whole course/i });
    this.courseDemandLink = this.chairmanNav.getByRole('link', { name: 'Course Demand' });
    this.sectionFacultyLink = this.chairmanNav.getByRole('link', { name: 'Section Faculty' });
    this.sectionCancellationLink = this.chairmanNav.getByRole('link', { name: 'Section Cancellation' });
    this.advisingWindowLink = this.chairmanNav.getByRole('link', { name: 'Advising Window' });
    this.courseLimitLink = this.chairmanNav.getByRole('link', { name: 'Course & Credit Limit' });
    this.prereqExemptLink = this.chairmanNav.getByRole('link', { name: 'Prerequisite Exemption' });
    this.changePasswordLink = this.chairmanNav.getByRole('link', { name: /Change password/i });
    this.signOutLink = this.chairmanNav.getByRole('link', { name: 'Sign out' });

    this.seatSummaryRegion = page.getByRole('region', { name: 'Seat summary' });
    this.seatSummaryHeading = this.seatSummaryRegion.getByRole('heading', { name: 'Seat summary' });
    this.filterCoursesInput = this.seatSummaryRegion.getByRole('searchbox', { name: 'Filter courses' });
    this.seatSummaryTable = this.seatSummaryRegion.locator('table');
    this.seatSummaryRows = this.seatSummaryTable.locator('tbody tr:visible');
    this.seatSummaryFooterRow = this.seatSummaryTable.locator('tfoot tr');
    this.rowsPerPageSelect = this.seatSummaryRegion.getByRole('combobox', { name: 'Rows per page' });
    this.paginationStatus = this.seatSummaryRegion.getByText(/Showing \d+/);
    this.previousPageButton = this.seatSummaryRegion.getByRole('button', { name: 'Previous page' });
    this.nextPageButton = this.seatSummaryRegion.getByRole('button', { name: 'Next page' });
    this.bottomGoodToKnowNote = page.getByText(/Good to know:/i);
  }

  async goto(): Promise<void> {
    await this.page.goto('index.php/faculty/chairman');
    await this.waitForReady();
  }

  getSortButton(columnName: 'Course' | 'Sections' | 'Full' | 'Capacity' | 'Advised' | 'Free' | 'Filled'): Locator {
    return this.seatSummaryTable.getByRole('button', { name: new RegExp(`^${columnName}(\\s*[↑↓])?$`, 'i') });
  }

  getCourseChangeLink(courseCode: string): Locator {
    return this.seatSummaryRegion.getByRole('link', { name: `Change the capacity of ${courseCode}`, exact: true });
  }

  async filterSeatSummary(courseCode: string): Promise<void> {
    await this.filterCoursesInput.fill(courseCode);
  }

  async navigateToSectionSeat(): Promise<RdsChairmanSectionSeatPage> {
    await this.sectionSeatLink.click();
    await this.waitForReady();
    return new RdsChairmanSectionSeatPage(this.page);
  }

  async navigateToCapacityChange(): Promise<RdsChairmanCapacityChangePage> {
    await this.capacityChangeLink.click();
    await this.waitForReady();
    return new RdsChairmanCapacityChangePage(this.page);
  }

  async navigateToSectionFaculty(): Promise<RdsChairmanSectionFacultyPage> {
    await this.sectionFacultyLink.click();
    await this.waitForReady();
    return new RdsChairmanSectionFacultyPage(this.page);
  }

  async navigateToSectionCancellation(): Promise<RdsChairmanSectionCancellationPage> {
    await this.sectionCancellationLink.click();
    await this.waitForReady();
    return new RdsChairmanSectionCancellationPage(this.page);
  }

  async navigateToPrerequisiteExemption(): Promise<RdsChairmanPrerequisiteExemptionPage> {
    await this.prereqExemptLink.click();
    await this.waitForReady();
    return new RdsChairmanPrerequisiteExemptionPage(this.page);
  }

  async navigateToCourseLimit(): Promise<RdsChairmanCourseLimitPage> {
    await this.courseLimitLink.click();
    await this.waitForReady();
    return new RdsChairmanCourseLimitPage(this.page);
  }

  async navigateToCourseDemand(): Promise<RdsChairmanCourseDemandPage> {
    await this.courseDemandLink.click();
    await this.waitForReady();
    return new RdsChairmanCourseDemandPage(this.page);
  }

  async navigateToAdvisingWindow(): Promise<RdsChairmanAdvisingPage> {
    await this.advisingWindowLink.click();
    await this.waitForReady();
    return new RdsChairmanAdvisingPage(this.page);
  }

  async navigateToChangePassword(): Promise<ChangePasswordPage> {
    await this.changePasswordLink.click();
    await this.waitForReady();
    return new ChangePasswordPage(this.page);
  }

  async signOut(): Promise<void> {
    await this.signOutLink.click();
    await this.waitForReady();
  }
}
