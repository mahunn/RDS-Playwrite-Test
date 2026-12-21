import { test, expect } from '../../../src/fixtures/base';
import { RdsLoginPage } from '../../../src/pages/RdsLoginPage';
import studentData from '../../data/rds-student-data.json';

test.describe('Student Portal > Home & Activity Status', () => {
  test('1. Student landing info, Activity Status, and Code of Conduct link validation @smoke @student-home', async ({
    page,
  }) => {
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const landingPage = await loginPage.loginAsStudent(studentData.advisingStudent1);

    await test.step('Verify student greeting and URL on landing page', async () => {
      await expect(page).toHaveURL(/students\/landing/);
      await expect(landingPage.welcomeHeading).toContainText(studentData.advisingStudent1.displayName);
      await expect(landingPage.activityStatusHeading).toBeVisible();
    });

    await test.step('Verify Student Code of Conduct PDF link resolves with HTTP 200', async () => {
      await expect(landingPage.codeOfConductLink).toBeVisible();
      const href = await landingPage.codeOfConductLink.getAttribute('href');
      expect(href).toBeTruthy();
      const response = await page.request.get(href!);
      expect(response.status(), `Broken link detected: ${href}`).toBe(200);
    });
  });

  test('2. Student advising window eligibility check for 2413417 & 2412570 @advising', async ({ page }) => {
    for (const student of [studentData.advisingStudent1, studentData.advisingStudent2]) {
      const loginPage = new RdsLoginPage(page);
      await loginPage.goto();
      await loginPage.loginAsStudent(student);
      await expect(page).toHaveURL(/students\/landing/);

      await page.goto('index.php/students/advising');
      const isAdvisingOpen = page.url().includes('students/advising') &&
        (await page.getByText(/North South University Online Advising System|Advising slip/i).isVisible().catch(() => false));

      if (isAdvisingOpen) {
        await expect(page.locator('#searchText').or(page.getByRole('searchbox'))).toBeVisible();
      } else {
        const closedOrIneligibleNotice = loginPage.alertBanner
          .or(page.getByRole('heading', { name: /Student Advising is not yet enabled/i }))
          .or(page.getByText(/You are not eligible to advise|Your Advising Time is over|Student Advising is not yet enabled/i))
          .first();
        await expect(closedOrIneligibleNotice).toContainText(
          /You are not eligible to advise|Your Advising Time is over|Student Advising is not yet enabled/i
        );
      }
    }
  });
});
