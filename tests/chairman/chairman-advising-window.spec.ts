import { test, expect } from '../../src/fixtures/base';
import { RdsLoginPage } from '../../src/pages/RdsLoginPage';
import chairmanData from '../data/rds-chairman-data.json';

test.describe('Chairman > Advising Window (Search, Add/Drop, MAT250 & Responsiveness)', () => {
  test('1. Open student 2413417 advising window, search missing-sec-1-2 courses, add/remove & discard @smoke @chairman', async ({
    page,
  }) => {
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const chairHome = await loginPage.loginAsChairman(chairmanData.chairmen.ece);
    const advisingPage = await chairHome.navigateToAdvisingWindow();

    await test.step('Load Advising Window for student 2413417', async () => {
      await advisingPage.openStudentAdvising(chairmanData.students.primary);
      await expect(page).toHaveURL(/faculty\/chairman\/advising\?studentNumber=2413417/);
      await expect(advisingPage.slipRegion).toBeVisible();
      await expect(advisingPage.offeredCoursesRegion).toBeVisible();
      await expect(advisingPage.slipSummary).toBeVisible();
      await expect(advisingPage.saveButton).toBeVisible();
      await expect(advisingPage.discardButton).toBeVisible();
      await expect(advisingPage.refreshButton).toBeVisible();
    });

    await test.step('Verify Course Search finds CSE323, CSE499, BEN205, ACT202 (even without sec 1/2)', async () => {
      for (const courseCode of chairmanData.searchCourses) {
        await advisingPage.filterCourses(courseCode);
        const matchingBtn = advisingPage.offeredCoursesRegion
          .getByRole('button', { name: new RegExp(`^${courseCode}[A-Z]?\\.`, 'i') })
          .first();
        await expect(matchingBtn, `Expected search to find ${courseCode}`).toBeVisible();
      }
      await advisingPage.filterCourses('');
    });

    await test.step('Test taking, removing, and discarding an offered section without persisting', async () => {
      await advisingPage.filterCourses('ACT201');
      const act201Sec1 = advisingPage.getSectionButton('ACT201.1');
      await expect(act201Sec1).toBeVisible();
      await act201Sec1.click();

      const removeAct201 = advisingPage.getSlipRemoveButton('ACT201.1');
      if (await removeAct201.isVisible().catch(() => false)) {
        await removeAct201.click();
      }
      await advisingPage.discardButton.click();
      await expect(advisingPage.slipSummary).toBeVisible();
    });

    await test.step('Verify rapid/double clicks on offered courses do not freeze UI', async () => {
      await advisingPage.filterCourses('BIO202L');
      const bioBtn = advisingPage.offeredCoursesRegion.getByRole('button', { name: /^BIO202L\./i }).first();
      if (await bioBtn.isVisible().catch(() => false)) {
        await bioBtn.dblclick();
        const prereqDialog = page.getByRole('dialog');
        if (await prereqDialog.isVisible().catch(() => false)) {
          await expect(prereqDialog).toHaveCount(1);
          await prereqDialog.getByRole('button', { name: 'Cancel' }).click();
          await expect(prereqDialog).not.toBeVisible();
        }
      }
      await advisingPage.filterCourses('');
      await expect(advisingPage.courseSearchInput).toBeEditable();
    });
  });

  test('2. Check MAT250 duplicate course entry for student 2512570 @regression @chairman', async ({ page }) => {
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const chairHome = await loginPage.loginAsChairman(chairmanData.chairmen.ece);
    const advisingPage = await chairHome.navigateToAdvisingWindow();

    await advisingPage.openStudentAdvising(chairmanData.students.mat250Check);
    await expect(advisingPage.offeredCoursesRegion).toBeVisible();

    await advisingPage.filterCourses('MAT250');
    const mat250Sections = await advisingPage.offeredCoursesRegion
      .getByRole('button', { name: /^MAT250\.\d+/i })
      .allInnerTexts();

    const sectionCodes = mat250Sections.map((txt) => txt.trim().split(/\s+/)[0]);
    const uniqueCodes = new Set(sectionCodes);
    expect(sectionCodes.length).toBe(uniqueCodes.size);
  });
});
