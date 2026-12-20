import { test, expect } from '../../src/fixtures/base';
import { RdsLoginPage } from '../../src/pages/RdsLoginPage';
import chairmanData from '../data/rds-chairman-data.json';

test.describe('Chairman > Course & Credit Limit, Course Demand & Change Password', () => {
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
      await expect(limitPage.maxCourseInput).toHaveAttribute('min', '1');
      await expect(limitPage.maxCourseInput).toHaveAttribute('max', '15');
      await expect(limitPage.maxCreditInput).toHaveAttribute('min', '1');
      await expect(limitPage.maxCreditInput).toHaveAttribute('max', '35');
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
  });

  test('2. Enhanced Course Demand date filter, search & Chairman Change Password OTP dry-run @smoke @chairman', async ({
    page,
  }) => {
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const chairHome = await loginPage.loginAsChairman(chairmanData.chairmen.ece);

    await test.step('Navigate to Course Demand and verify summary, date filter, and live search', async () => {
      const demandPage = await chairHome.navigateToCourseDemand();
      await expect(page).toHaveURL(/faculty\/chairman\/courseRequest/);
      await expect(demandPage.pageHeading).toBeVisible();
      await expect(demandPage.summaryBanner).toBeVisible();
      await expect(demandPage.requestDateSelect).toBeVisible();
      await expect(demandPage.showButton).toBeVisible();
      await expect(demandPage.searchInput).toBeVisible();

      const optionCount = await demandPage.requestDateSelect.locator('option').count();
      if (optionCount > 1) {
        await demandPage.selectDateAndShow(1);
        await expect(demandPage.pageHeading).toBeVisible();
        await demandPage.selectDateAndShow(0);
      }

      await demandPage.filterByQuery('CSE');
      await expect(demandPage.searchInput).toHaveValue('CSE');
      await demandPage.filterByQuery('');
    });

    await test.step('Navigate to Change Password and verify OTP modal opens on Change (dry-run)', async () => {
      await chairHome.goto();
      const changePassPage = await chairHome.navigateToChangePassword();
      await expect(page).toHaveURL(/common\/change_password/);
      await expect(changePassPage.pageTitle).toBeVisible();

      await changePassPage.fillChangePasswordForm(
        chairmanData.chairmen.ece.password,
        'ChairPass123',
        'ChairPass123'
      );
      await changePassPage.clickChange();
      await expect(changePassPage.modalTitle).toBeVisible();
      await expect(changePassPage.emailRadio).toBeVisible();
      await expect(changePassPage.smsRadio).toBeVisible();
      await changePassPage.cancelVerification();
      await expect(changePassPage.modalTitle).not.toBeVisible();
    });
  });
});
