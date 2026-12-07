import { test, expect } from '../../src/fixtures/base';
import { RdsLoginPage } from '../../src/pages/RdsLoginPage';
import { RdsChairmanHomePage } from '../../src/pages/RdsChairmanHomePage';
import chairmanData from '../data/rds-chairman-data.json';

test.describe('Chairman > Seat Summary & Dashboard', () => {
  test.describe.configure({ mode: 'serial' });

  test('1. Seat Summary menus, sorting, filtering, and pagination @smoke @chairman', async ({ page }) => {
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const chairHome: RdsChairmanHomePage = await loginPage.loginAsChairman(chairmanData.chairmen.ece);

    await test.step('Verify Chairman home dashboard and navigation menu', async () => {
      await expect(page).toHaveURL(/faculty\/chairman/);
      await expect(chairHome.roleBadge).toBeVisible();
      await expect(chairHome.sectionSeatLink).toBeVisible();
      await expect(chairHome.capacityChangeLink).toBeVisible();
      await expect(chairHome.courseDemandLink).toBeVisible();
      await expect(chairHome.advisingWindowLink).toBeVisible();
      await expect(chairHome.courseLimitLink).toBeVisible();
    });

    await test.step('Verify Seat Summary table columns (Section, Full, Capacity, Advised, Free, Filled)', async () => {
      await expect(chairHome.seatSummaryHeading).toBeVisible();
      await expect(chairHome.getSortButton('Course')).toBeVisible();
      await expect(chairHome.getSortButton('Sections')).toBeVisible();
      await expect(chairHome.getSortButton('Full')).toBeVisible();
      await expect(chairHome.getSortButton('Capacity')).toBeVisible();
      await expect(chairHome.getSortButton('Advised')).toBeVisible();
      await expect(chairHome.getSortButton('Free')).toBeVisible();
      await expect(chairHome.getSortButton('Filled')).toBeVisible();
      await expect(chairHome.seatSummaryFooterRow).toContainText(/All \d+ courses/);
    });

    await test.step('Verify Seat Summary column sorting menus are interactive', async () => {
      for (const col of ['Sections', 'Full', 'Capacity', 'Advised', 'Free'] as const) {
        const sortBtn = chairHome.getSortButton(col);
        await sortBtn.click();
        await expect(chairHome.seatSummaryRows.first()).toBeVisible();
      }
    });

    await test.step('Verify pagination and rows-per-page controls', async () => {
      await expect(chairHome.rowsPerPageSelect).toBeVisible();
      await chairHome.rowsPerPageSelect.selectOption('10');
      await expect(chairHome.seatSummaryRows).toHaveCount(10);
      await expect(chairHome.nextPageButton).toBeEnabled();
      await chairHome.nextPageButton.click();
      await expect(chairHome.previousPageButton).toBeEnabled();
      await chairHome.previousPageButton.click();
    });

    await test.step('Verify course filter and Change link route', async () => {
      await chairHome.filterSeatSummary('CSE115');
      const changeLink = chairHome.getCourseChangeLink('CSE115');
      await expect(changeLink).toBeVisible();
      await expect(changeLink).toHaveAttribute(
        'href',
        /faculty\/chairman\/capacityChange\?semesterCode=271&courseCode=CSE115/
      );
    });
  });

  test('2. Bottom notice should not contain confusing "every save needs a new code" text @regression @chairman', async ({
    page,
  }) => {
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const chairHome = await loginPage.loginAsChairman(chairmanData.chairmen.ece);

    await expect(chairHome.seatSummaryHeading).toBeVisible();
    // QA sheet: Remove line "Good to know: every save needs a new code."
    await expect(page.getByText('Good to know: every save needs a new code.')).toHaveCount(0);
  });
});
