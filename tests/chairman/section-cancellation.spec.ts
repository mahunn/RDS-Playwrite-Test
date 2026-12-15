import { test, expect } from '../../src/fixtures/base';
import { RdsLoginPage } from '../../src/pages/RdsLoginPage';
import { RdsChairmanSectionCancellationPage } from '../../src/pages/RdsChairmanSectionCancellationPage';
import chairmanData from '../data/rds-chairman-data.json';

test.describe('Chairman > Section Cancellation', () => {
  test('1. Search section, inspect section details, and Cancel Section OTP dry-run @smoke @chairman', async ({
    page,
  }) => {
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const chairHome = await loginPage.loginAsChairman(chairmanData.chairmen.ece);
    const cancelPage: RdsChairmanSectionCancellationPage = await chairHome.navigateToSectionCancellation();

    await test.step('Verify Section Cancellation page and search CSE115 section 1', async () => {
      await expect(page).toHaveURL(/faculty\/chairman\/sectionCancel/);
      await expect(cancelPage.pageHeading).toBeVisible();
      await expect(cancelPage.policyBanner).toBeVisible();
      await cancelPage.searchSection(
        chairmanData.testCourse.courseCode,
        chairmanData.testCourse.section
      );
      await expect(page).toHaveURL(/sectionCancel\?semesterCode=271&courseCode=CSE115&section=1/);
    });

    await test.step('Verify section summary table and Cancel Section button', async () => {
      const headers = await cancelPage.tableHeaders.allInnerTexts();
      expect(headers.map((h) => h.trim().toUpperCase())).toEqual([
        'COURSE',
        'SECTION',
        'FACULTY',
        'TIME',
        'ROOM',
        'ADVISED',
        'CAPACITY',
      ]);
      await expect(cancelPage.tableRows).toHaveCount(1);
      await expect(cancelPage.tableRows.first()).toContainText('CSE115');
      await expect(cancelPage.cancelSectionButton).toBeVisible();
    });

    await test.step('Click Cancel Section and verify OTP modal opens (dry-run without cancelling)', async () => {
      await cancelPage.clickCancelSection();
      await expect(cancelPage.verificationDialog).toBeVisible();
      await expect(cancelPage.emailRadio).toBeVisible();
      await expect(cancelPage.smsRadio).toBeVisible();
      await expect(cancelPage.sendCodeButton).toBeVisible();
      await cancelPage.cancelOtpDialog();
      await expect(cancelPage.verificationDialog).not.toBeVisible();
    });
  });
});
