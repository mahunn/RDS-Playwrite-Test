import { test, expect } from '../../src/fixtures/base';
import { RdsLoginPage } from '../../src/pages/RdsLoginPage';
import chairmanData from '../data/rds-chairman-data.json';

test.describe('Chairman > Course & Credit Limit, Course Demand, Change Password & Multi-Dept Login', () => {
  test('1. Course & Credit Limit search, max/reduce values, session check, and OTP dry-run @smoke @chairman', async ({
    page,
  }) => {
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const chairHome = await loginPage.loginAsChairman(chairmanData.chairmen.ece);
    const limitPage = await chairHome.navigateToCourseLimit();

    await test.step('Verify Course & Credit Limit page and search student 2413417', async () => {
      await expect(limitPage.pageHeading).toBeVisible();
      await limitPage.searchStudent(chairmanData.students.primary);
      await expect(page).toHaveURL(/studentNumber=2413417/);
      await expect(limitPage.policyBanner).toBeVisible();
      await expect(limitPage.studentTableRow).toContainText('2413417');
      await expect(limitPage.currentLimitCell).toBeVisible();
    });

    await test.step('Set max limits (15/35) then reduce (8/10) and verify OTP modal opens without session expiry', async () => {
      await limitPage.setLimits('15', '35');
      await expect(limitPage.maxCourseInput).toHaveValue('15');
      await expect(limitPage.maxCreditInput).toHaveValue('35');

      await limitPage.setLimits('8', '10');
      await expect(limitPage.maxCourseInput).toHaveValue('8');
      await expect(limitPage.maxCreditInput).toHaveValue('10');

      await limitPage.clickSave();
      await expect(limitPage.sessionExpiredMessage).not.toBeVisible();
      await expect(limitPage.verificationDialog).toBeVisible();
      await expect(limitPage.emailRadio).toBeVisible();
      await expect(limitPage.smsRadio).toBeVisible();
      await limitPage.cancelOtpDialog();
      await expect(limitPage.verificationDialog).not.toBeVisible();
    });

    await test.step('Verify heading matches requested "(Student style)" label', async () => {
      await expect(limitPage.pageHeading).toContainText('Course & Credit Limit (Student style)');
    });
  });

  test('2. Course Demand page & Chairman Change Password OTP dry-run @smoke @chairman', async ({ page }) => {
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const chairHome = await loginPage.loginAsChairman(chairmanData.chairmen.ece);

    await test.step('Navigate to Course Demand and verify summary', async () => {
      const demandPage = await chairHome.navigateToCourseDemand();
      await expect(page).toHaveURL(/faculty\/chairman\/courseRequest/);
      await expect(demandPage.pageHeading).toBeVisible();
      await expect(demandPage.summaryText).toBeVisible();
    });

    await test.step('Navigate to Change Password and verify OTP modal opens on Change (dry-run)', async () => {
      await chairHome.goto();
      const changePassPage = await chairHome.navigateToChangePassword();
      await expect(page).toHaveURL(/common\/change_password/);
      await expect(changePassPage.pageTitle).toBeVisible();

      await changePassPage.fillChangePasswordForm('123', 'ChairPass123', 'ChairPass123');
      await changePassPage.clickChange();
      await expect(changePassPage.modalTitle).toBeVisible();
      await expect(changePassPage.emailRadio).toBeVisible();
      await expect(changePassPage.smsRadio).toBeVisible();
      await changePassPage.cancelVerification();
      await expect(changePassPage.modalTitle).not.toBeVisible();
    });
  });

  test('3. Other department chairman accounts (chair.mkt, chair.bbt) sign in and sign out cleanly @smoke @chairman', async ({
    page,
  }) => {
    for (const deptChair of [chairmanData.chairmen.mkt, chairmanData.chairmen.bbt]) {
      const loginPage = new RdsLoginPage(page);
      await loginPage.goto();
      const chairHome = await loginPage.loginAsChairman(deptChair);
      await expect(page).toHaveURL(/faculty\/chairman/);
      await expect(chairHome.greetingHeading).toBeVisible();
      await chairHome.signOut();
      await expect(loginPage.usernameInput).toBeVisible();
    }
  });
});
