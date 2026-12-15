import { test, expect } from '../../src/fixtures/base';
import { RdsLoginPage } from '../../src/pages/RdsLoginPage';
import { RdsChairmanHomePage } from '../../src/pages/RdsChairmanHomePage';
import matrix from '../data/nsu-multi-dept-matrix.json';

test.describe('Chairman > Multi-Department Regression Matrix (SEPS, SBE, SHLS, SHSS)', () => {
  test('1. All 18 Department Chairmen sign in and verify Seat Summary & department course filtering @regression @multi-dept', async ({
    page,
  }) => {
    test.slow();
    test.setTimeout(240000);

    for (const chair of matrix.chairs) {
      await test.step(`Verify ${chair.school} / ${chair.dept} (${chair.username})`, async () => {
        const loginPage = new RdsLoginPage(page);
        await loginPage.goto();
        const chairHome: RdsChairmanHomePage = await loginPage.loginAsChairman({
          username: chair.username,
          password: matrix.defaultPassword,
        });

        await expect(page).toHaveURL(/faculty\/chairman/);
        await expect(chairHome.roleBadge).toBeVisible();
        await expect(chairHome.seatSummaryHeading).toBeVisible();
        await expect(chairHome.seatSummaryRows.first()).toBeVisible();

        const courseToCheck = (chair as { deptCourse271?: string }).deptCourse271 || chair.sampleCourse;
        await chairHome.filterSeatSummary(courseToCheck);
        await expect(chairHome.seatSummaryTable).toContainText(courseToCheck);

        await chairHome.signOut();
        await expect(loginPage.usernameInput).toBeVisible();
      });
    }
  });

  test('2. Department isolation & Prerequisite Exemption across SEPS, SBE, SHLS & SHSS chairs @regression @multi-dept', async ({
    page,
  }) => {
    test.slow();
    test.setTimeout(180000);

    await test.step('Verify chair.ece is scoped to ECE only (cannot manage ACT202 or BBA student 2412570)', async () => {
      const loginPage = new RdsLoginPage(page);
      await loginPage.goto();
      const chairHome = await loginPage.loginAsChairman({
        username: 'chair.ece',
        password: matrix.defaultPassword,
      });

      const prereqPage = await chairHome.navigateToPrerequisiteExemption();
      await prereqPage.searchCourse('CSE323');
      await expect(prereqPage.courseHeading).toContainText('CSE323');

      await prereqPage.searchCourse('ACT202');
      await expect(prereqPage.courseHeading).toHaveCount(0);

      const limitPage = await chairHome.navigateToCourseLimit();
      await limitPage.searchStudent('2412570');
      await expect(limitPage.studentTableRow).toHaveCount(0);

      await chairHome.signOut();
    });

    const deptSamples = [
      { username: 'chair.act', prereqCourse: 'ACT202', studentIds: [] as string[] },
      { username: 'chair.mkt', prereqCourse: 'MKT337', studentIds: ['2412570', '2212390'] },
      { username: 'chair.law', prereqCourse: 'LAW102', studentIds: ['2625417', '2628548'] },
      { username: 'chair.arc', prereqCourse: 'ARC112', studentIds: ['2625392'] },
      { username: 'chair.phr', prereqCourse: 'PHR211', studentIds: ['2625165', '2628576'] },
      { username: 'chair.cee', prereqCourse: 'CEE211', studentIds: ['2625452'] },
    ];

    for (const dept of deptSamples) {
      await test.step(`Verify ${dept.username} manages own prerequisite (${dept.prereqCourse}) & department students`, async () => {
        const loginPage = new RdsLoginPage(page);
        await loginPage.goto();
        const chairHome = await loginPage.loginAsChairman({
          username: dept.username,
          password: matrix.defaultPassword,
        });

        const prereqPage = await chairHome.navigateToPrerequisiteExemption();
        await prereqPage.searchCourse(dept.prereqCourse);
        await expect(prereqPage.courseHeading).toContainText(dept.prereqCourse);
        await expect(prereqPage.prerequisitesText).toBeVisible();

        for (const studentId of dept.studentIds) {
          const limitPage = await chairHome.navigateToCourseLimit();
          await limitPage.searchStudent(studentId);
          await expect(limitPage.studentTableRow).toContainText(studentId);
          await expect(limitPage.currentLimitCell).toBeVisible();
        }

        await chairHome.signOut();
      });
    }
  });

  test('3. Representative student types (CSE, EEE, Blocked MSCSE) in ECE Course Limit & Advising Window @regression @multi-dept', async ({
    page,
  }) => {
    test.slow();
    const loginPage = new RdsLoginPage(page);
    await loginPage.goto();
    const chairHome = await loginPage.loginAsChairman({
      username: 'chair.ece',
      password: matrix.defaultPassword,
    });

    for (const studentId of ['2413417', '2625477']) {
      await test.step(`Verify Enrolled student ${studentId} in ECE Course & Credit Limit and Advising Window`, async () => {
        const limitPage = await chairHome.navigateToCourseLimit();
        await limitPage.searchStudent(studentId);
        await expect(limitPage.studentTableRow).toContainText(studentId);

        const advisingPage = await chairHome.navigateToAdvisingWindow();
        await advisingPage.openStudentAdvising(studentId);
        await expect(advisingPage.slipRegion).toBeVisible();
        await expect(advisingPage.offeredCoursesRegion).toBeVisible();
      });
    }

    await test.step('Verify Blocked student 2628518 is rejected by Course & Credit Limit guard', async () => {
      const limitPage = await chairHome.navigateToCourseLimit();
      await limitPage.searchStudent('2628518');
      await expect(page.getByText(/Only Enrolled students can be changed/i)).toBeVisible();
    });
  });
});
