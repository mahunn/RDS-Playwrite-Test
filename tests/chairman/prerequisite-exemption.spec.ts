import { test, expect } from '../../src/fixtures/base';
import { RdsLoginPage } from '../../src/pages/RdsLoginPage';
import { RdsChairmanPrerequisiteExemptionPage } from '../../src/pages/RdsChairmanPrerequisiteExemptionPage';
import chairmanData from '../data/rds-chairman-data.json';

test.describe('Chairman > Prerequisite Exemption', () => {
  test('1. Search course prerequisites, enter student IDs, and OTP dry-run @smoke @chairman', async ({
    page,
  }) => {
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const chairHome = await loginPage.loginAsChairman(chairmanData.chairmen.ece);
    const prereqPage: RdsChairmanPrerequisiteExemptionPage =
      await chairHome.navigateToPrerequisiteExemption();

    await test.step('Verify Prerequisite Exemption page and search CSE323', async () => {
      await expect(page).toHaveURL(/faculty\/chairman\/prereqExempt/);
      await expect(prereqPage.pageHeading).toBeVisible();
      await prereqPage.searchCourse(chairmanData.prereqExemptCourse);
      await expect(page).toHaveURL(/prereqExempt\?courseCode=CSE323/);
      await expect(prereqPage.courseHeading).toContainText('CSE323');
      await expect(prereqPage.prerequisitesText).toContainText(/CSE332/);
    });

    await test.step('Enter student IDs and verify OTP modal opens on Save (dry-run)', async () => {
      await expect(prereqPage.studentIdsTextarea).toBeVisible();
      await prereqPage.enterStudentIds(
        `${chairmanData.students.primary}, ${chairmanData.students.secondary}`
      );
      await prereqPage.clickSave();
      await expect(prereqPage.verificationDialog).toBeVisible();
      await expect(prereqPage.emailRadio).toBeVisible();
      await expect(prereqPage.smsRadio).toBeVisible();
      await expect(prereqPage.sendCodeButton).toBeVisible();
      await prereqPage.cancelOtpDialog();
      await expect(prereqPage.verificationDialog).not.toBeVisible();
    });
  });
});
