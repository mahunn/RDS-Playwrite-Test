import { test, expect } from '../../../src/fixtures/base';
import { RdsLoginPage } from '../../../src/pages/RdsLoginPage';
import matrix from '../../data/nsu-multi-dept-matrix.json';

test.describe('Student Portal > Multi-Type Student Login & Portal Access', () => {
  test('1. Undergrad, Bi-Semester, Tri-Semester, Masters & Probation student profiles authenticate and reach landing @regression @multi-dept', async ({
    page,
  }) => {
    test.slow();
    test.setTimeout(240000);

    for (const profile of matrix.studentProfiles) {
      await test.step(`Sign in as ${profile.type} (${profile.studentId})`, async () => {
        const loginPage = new RdsLoginPage(page);
        await loginPage.goto();
        const landingPage = await loginPage.loginAsStudent({
          username: profile.studentId,
          password: matrix.defaultPassword,
        });

        await expect(page, `Login failed for ${profile.studentId}`).toHaveURL(/students\/landing/);
        await expect(landingPage.welcomeHeading).toBeVisible();
        await landingPage.logout();
        await expect(loginPage.usernameInput).toBeVisible();
      });
    }
  });
});
