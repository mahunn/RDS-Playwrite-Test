import { test, expect } from '../../src/fixtures/base';
import { RdsLoginPage } from '../../src/pages/RdsLoginPage';
import { RdsChairmanCapacityChangePage } from '../../src/pages/RdsChairmanCapacityChangePage';
import chairmanData from '../data/rds-chairman-data.json';

test.describe('Chairman > Section Capacity Change (Course Wise)', () => {
  test('1. Course-wise search without Section input, Request By check, scroll check, and OTP dry-run @smoke @chairman', async ({
    page,
  }) => {
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const chairHome = await loginPage.loginAsChairman(chairmanData.chairmen.ece);
    const capacityPage: RdsChairmanCapacityChangePage = await chairHome.navigateToCapacityChange();

    await test.step('Verify Section input is removed from Course Wise Capacity Change search form', async () => {
      await expect(capacityPage.pageHeading).toBeVisible();
      await expect(capacityPage.courseInput).toBeVisible();
      await expect(capacityPage.sectionInput).toHaveCount(0);
    });

    await test.step('Search CSE115 and verify multiple sections render with Time & Room columns', async () => {
      await capacityPage.searchCourse(chairmanData.testCourse.courseCode);
      await expect(page).toHaveURL(/faculty\/chairman\/capacityChange\?semesterCode=271&courseCode=CSE115/);
      await expect(capacityPage.policyBanner).toBeVisible();
      const headers = await capacityPage.tableHeaders.allInnerTexts();
      expect(headers.map((h) => h.trim().toUpperCase())).toEqual([
        'COURSE',
        'SECTION',
        'FACULTY',
        'TIME',
        'ROOM',
        'CAPACITY',
        'ADVISED',
      ]);
      const rowCount = await capacityPage.tableRows.count();
      expect(rowCount).toBeGreaterThan(1);
    });

    await test.step('Verify Capacity spinbuttons ignore mouse wheel scroll after editing', async () => {
      const firstCapacityInput = capacityPage.capacityInputs.first();
      const initialVal = await firstCapacityInput.inputValue();
      const targetVal = initialVal === '35' ? '36' : '35';
      await firstCapacityInput.fill(targetVal);
      await firstCapacityInput.focus();
      const box = await firstCapacityInput.boundingBox();
      if (box) {
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await page.mouse.wheel(0, -120);
      }
      await expect(firstCapacityInput).toHaveValue(targetVal);
    });

    await test.step('Verify Save opens OTP verification dialog (dry-run Cancel)', async () => {
      await capacityPage.clickSave();
      await expect(capacityPage.verificationDialog).toBeVisible();
      await expect(capacityPage.emailRadio).toBeVisible();
      await expect(capacityPage.smsRadio).toBeVisible();
      await capacityPage.cancelOtpDialog();
      await expect(capacityPage.verificationDialog).not.toBeVisible();
    });
  });

  test('2. Course Wise Capacity Change table includes Request By column @regression @chairman', async ({
    page,
  }) => {
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const chairHome = await loginPage.loginAsChairman(chairmanData.chairmen.ece);
    const capacityPage = await chairHome.navigateToCapacityChange();
    await capacityPage.searchCourse(chairmanData.testCourse.courseCode);
    await expect(capacityPage.tableHeaders.filter({ hasText: /Request By/i })).toHaveCount(1);
  });
});
