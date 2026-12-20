import { test, expect } from '../../../src/fixtures/base';
import { RdsLoginPage } from '../../../src/pages/RdsLoginPage';
import studentData from '../../data/rds-student-data.json';

test.describe('Student Portal > Course Request', () => {
  test('1. Course Request page loads and offers courses for request @smoke @course-request', async ({ page }) => {
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const landingPage = await loginPage.loginAsStudent(studentData.advisingStudent1);
    const courseRequestPage = await landingPage.navigateToCourseRequest();

    await test.step('Verify Course Request route and heading', async () => {
      await expect(page).toHaveURL(/common\/feedback\/RequestCourse/);
      await expect(courseRequestPage.pageHeading).toBeVisible();
      await expect(
        courseRequestPage.requestedCoursesHeading.or(courseRequestPage.preAdvisedNotice).first()
      ).toBeVisible();
    });

    await test.step('Verify offered courses are available to request (not showing "No course is offered")', async () => {
      await expect(courseRequestPage.noOfferedCoursesMessage).toHaveCount(0);
      await expect(
        courseRequestPage.courseCombobox.or(courseRequestPage.courseSelect).first()
      ).toBeVisible();
      await expect(courseRequestPage.submitButton).toBeVisible();
    });
  });
});
