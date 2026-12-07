import { test, expect } from '../../../src/fixtures/base';
import { RdsLoginPage } from '../../../src/pages/RdsLoginPage';
import studentData from '../../data/rds-student-data.json';

test.describe('Student Portal > Logout', () => {
  test('1. Logout terminates session and blocks protected routes @smoke @auth', async ({ page }) => {
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const landingPage = await loginPage.loginAsStudent(studentData.advisingStudent2);

    await expect(page).toHaveURL(/students\/landing/);
    await landingPage.logout();

    await expect(loginPage.usernameInput).toBeVisible();

    await page.goto('index.php/students/landing');
    await expect(loginPage.usernameInput).toBeVisible();
  });
});
