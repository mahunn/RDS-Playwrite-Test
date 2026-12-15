import { test, expect } from '../../src/fixtures/base';
import { RdsLoginPage } from '../../src/pages/RdsLoginPage';
import { RdsChairmanSectionFacultyPage } from '../../src/pages/RdsChairmanSectionFacultyPage';
import chairmanData from '../data/rds-chairman-data.json';

test.describe('Chairman > Section Faculty', () => {
  test('1. Search course, verify faculty assignment table, select TBA & OTP dry-run @smoke @chairman', async ({
    page,
  }) => {
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const chairHome = await loginPage.loginAsChairman(chairmanData.chairmen.ece);
    const facultyPage: RdsChairmanSectionFacultyPage = await chairHome.navigateToSectionFaculty();

    await test.step('Verify Section Faculty page and search CSE115', async () => {
      await expect(page).toHaveURL(/faculty\/chairman\/sectionFaculty/);
      await expect(facultyPage.pageHeading).toBeVisible();
      await facultyPage.searchCourse(chairmanData.testCourse.courseCode);
      await expect(page).toHaveURL(/sectionFaculty\?semesterCode=271&courseCode=CSE115/);
      await expect(facultyPage.policyBanner).toBeVisible();
    });

    await test.step('Verify Section Faculty table columns and section rows', async () => {
      const headers = await facultyPage.tableHeaders.allInnerTexts();
      expect(headers.map((h) => h.trim().toUpperCase())).toEqual([
        'COURSE',
        'SECTION',
        'TIME',
        'ROOM',
        'ADVISED',
        'STATUS',
        'CURRENT FACULTY',
        'NEW FACULTY',
      ]);
      const rowCount = await facultyPage.tableRows.count();
      expect(rowCount).toBeGreaterThan(0);
    });

    await test.step('Pick a new faculty in Select2 picker and open OTP verification modal (dry-run)', async () => {
      await facultyPage.selectFirstRowFaculty('TBA');
      await facultyPage.clickSave();
      await expect(facultyPage.verificationDialog).toBeVisible();
      await expect(facultyPage.emailRadio).toBeVisible();
      await expect(facultyPage.smsRadio).toBeVisible();
      await expect(facultyPage.sendCodeButton).toBeVisible();
      await facultyPage.cancelOtpDialog();
      await expect(facultyPage.verificationDialog).not.toBeVisible();
    });
  });
});
