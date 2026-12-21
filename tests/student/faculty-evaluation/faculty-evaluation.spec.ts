import { test, expect } from '../../../src/fixtures/base';
import { RdsStudentLandingPage } from '../../../src/pages/RdsStudentLandingPage';

test.describe('Student Faculty Evaluation', () => {
  test.use({ storageState: 'playwright/.auth/student.json' });

  test('1. Faculty Evaluation Navigation & Schedule Window Alert @smoke @evaluation', async ({ page }) => {
    const studentLandingPage = new RdsStudentLandingPage(page);

    await test.step('Navigate to student dashboard', async () => {
      await studentLandingPage.goto();
      await expect(page).toHaveURL(/students\/landing/);
      await expect(studentLandingPage.welcomeHeading).toBeVisible();
    });

    let facultyEvalPage: any;
    await test.step('Navigate to Faculty Evaluation via navbar', async () => {
      facultyEvalPage = await studentLandingPage.navigateToFacultyEvaluation();
      await expect(page).toHaveURL(/FacultyEvaluation/);
      await expect(facultyEvalPage.pageHeading).toBeVisible();
    });

    await test.step('Verify evaluation schedule window alert or completed evaluation table', async () => {
      if (await facultyEvalPage.evaluationNoticeAlert.isVisible()) {
        await expect(facultyEvalPage.evaluationNoticeAlert).toContainText(
          /Faculty evaluation\s*\([^)]+\)\s*for\s+[\w\s]+\s+start from\s+\d{2}-[A-Za-z]{3}-\d{4}\s+to\s+\d{2}-[A-Za-z]{3}-\d{4}/i
        );
      } else {
        await expect(facultyEvalPage.evaluationCompleteHeading).toBeVisible();
        await expect(facultyEvalPage.coursesTable).toBeVisible();
      }
    });

    await test.step('Verify footer brand notice', async () => {
      await expect(facultyEvalPage.footerBrand).toBeVisible();
    });
  });
});

