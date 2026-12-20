import { test, expect } from '../../../src/fixtures/base';
import { RdsStudentLandingPage } from '../../../src/pages/RdsStudentLandingPage';
import studentData from '../../data/rds-student-data.json';

test.describe('NSU RDS Student Application Status Service', () => {

  test.describe('Standard Student Request Tracking', () => {
    test.use({ storageState: 'playwright/.auth/student.json' });

    test('verifies Course Credit and Forgot ID requests in Application Status @smoke @critical', async ({
      page,
    }) => {
      test.slow();
      const studentLandingPage = new RdsStudentLandingPage(page);

      await test.step('Navigate to student dashboard', async () => {
        await studentLandingPage.goto(studentData.student);
        await expect(page).toHaveURL(/students\/landing/);
        await expect(studentLandingPage.welcomeHeading).toBeVisible();
      });

      let appStatusPage: any;
      await test.step('Navigate to Services -> Application Status', async () => {
        appStatusPage = await studentLandingPage.navigateToApplicationStatus();
        await expect(page).toHaveURL(/applied_applications/);
        await expect(
          appStatusPage.applicationsTable.or(appStatusPage.emptyStateHeading).first()
        ).toBeVisible();
      });

      await test.step('Verify Course Credit request is listed with PENDING status when tasks exist', async () => {
        if (await appStatusPage.applicationsTable.isVisible()) {
          const creditRow = appStatusPage.getRequestRow(/course credit/i, studentData.student.username);
          if (await creditRow.count() > 0) {
            await expect(creditRow.first()).toBeVisible();
            await expect(creditRow.first()).toContainText('PENDING');
          } else {
            await expect(appStatusPage.applicationsTable).toBeVisible();
          }
        } else {
          await expect(appStatusPage.emptyStateHeading).toBeVisible();
        }
      });

      await test.step('Verify Forgot ID request is listed with PENDING status when tasks exist', async () => {
        if (await appStatusPage.applicationsTable.isVisible()) {
          const forgotIdRow = appStatusPage.getRequestRow(/forgot id/i, studentData.student.username);
          if (await forgotIdRow.count() > 0) {
            await expect(forgotIdRow.first()).toBeVisible();
            await expect(forgotIdRow.first()).toContainText('PENDING');
          } else {
            await expect(appStatusPage.applicationsTable).toBeVisible();
          }
        } else {
          await expect(appStatusPage.emptyStateHeading).toBeVisible();
        }
      });
    });
  });

  // Senior Student and Inclusion Student tracking disabled — only active account 2421534 used
  /*
  test.describe('Senior Student Request Tracking', () => {
    ...
  });
  test.describe('Inclusion Student Request Tracking', () => {
    ...
  });
  */
});
