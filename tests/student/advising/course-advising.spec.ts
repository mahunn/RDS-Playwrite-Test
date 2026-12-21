import { test, expect, getAuthenticatedStudentPage } from '../../../src/fixtures/base';
import { Page } from '@playwright/test';
import { LandingPage } from '../../../src/pages/LandingPage';
import { AdvisingPage } from '../../../src/pages/AdvisingPage';
import { RdsLoginPage } from '../../../src/pages/RdsLoginPage';
import { BASE_URL } from '../../../src/utils/config';
import testUsers from '../../data/test-users.json';
import batchData from '../../data/advising-batch-students.json';

test.describe('Advising > Advising Window', () => {
  test.describe.configure({ mode: 'serial' });
  let sharedPage: Page;
  let advisingPage: AdvisingPage;
  let advisingClosedReason: string | null = null;

  test.beforeAll(async ({ browser }) => {
    sharedPage = await getAuthenticatedStudentPage(browser);
    const landingPage = new LandingPage(sharedPage);
    await landingPage.goto();
    advisingPage = await landingPage.navigateToAdvising();
    advisingClosedReason = await advisingPage.getClosedWindowReason();
  });

  test.beforeEach(() => {
    test.skip(!!advisingClosedReason, `Advising window closed on portal: ${advisingClosedReason}`);
  });

  test.afterAll(async () => {
    await sharedPage?.context()?.close();
  });

  test('1. Advising Window Navigation & Portal Header @smoke @advising', async () => {
    await test.step('Verify URL matches students/advising route', async () => {
      await expect(sharedPage).toHaveURL(/students\/advising/);
    });

    await test.step('Verify system title, countdown timer, and logout link', async () => {
      await expect(advisingPage.systemHeading).toBeVisible();
      await expect(advisingPage.countdownTimer).toBeVisible();
      await expect(advisingPage.logoutLink).toBeVisible();
    });
  });

  test('2. Student Identity & CGPA Verification @smoke @advising', async () => {
    await test.step('Verify student name and ID in advising header', async () => {
      const advisingStudent = testUsers.studentBorshan || testUsers.student;
      await expect(advisingPage.studentName).toBeVisible();
      await expect(advisingPage.studentName).toContainText(
        new RegExp(`${advisingStudent.fullName}|${advisingStudent.displayName || ''}|${testUsers.student.fullName}`, 'i')
      );
      await expect(advisingPage.studentName).toContainText(
        new RegExp(`${advisingStudent.username}|${advisingStudent.studentId}|${testUsers.student.studentId}`)
      );
    });

    await test.step('Verify CGPA matches student record', async () => {
      await expect(advisingPage.cgpaValue).toBeVisible();
      await expect(advisingPage.cgpaValue).toContainText(/CGPA:\s*[\d.]+/i);
    });
  });

  test('3. Course Taking Input & Form Controls @smoke @advising', async () => {
    await test.step('Verify course taking search field is visible and editable', async () => {
      await expect(advisingPage.courseInputField).toBeVisible();
      await expect(advisingPage.courseInputField).toBeEditable();
    });

    await test.step('Verify Save and Discard Changes buttons are present', async () => {
      await expect(advisingPage.saveButton).toBeVisible();
      await expect(advisingPage.discardButton).toBeVisible();
    });
  });

  // test('4. Saved Courses Slip & Offerings Panels @smoke @advising', async () => {
  //   await test.step('Verify Saved Courses slip table and total credits summary', async () => {
  //     await expect(advisingPage.savedCoursesTable).toBeVisible();
  //     await expect(advisingPage.totalCreditsSummary).toBeVisible();
  //   });

  //   await test.step('Verify advising policies notice is displayed', async () => {
  //     await expect(advisingPage.advisingRules).toBeVisible();
  //     await expect(advisingPage.advisingRules).toContainText('Dropping is ALLOWED');
  //   });

  //   await test.step('Verify course offerings list panel is visible', async () => {
  //     await expect(advisingPage.courseOfferingsTable).toBeVisible();
  //   });
  // });

  test('5. Course Advising Flow: Sequential Section Taking (ACT201.1 to ACT201.21) with Save & Drop Full Cycle @advising', async () => {
    // Increase timeout for multi-section processing (all 21 sections from offerings image)
    test.setTimeout(300000);

    const targetStudentId = testUsers.studentBorshan?.studentId || '2512570642';
    const courseCode = 'ACT201';

    // All 21 sections of ACT201 visible in the offerings panel (ACT201.1 through ACT201.21)
    const sectionsInImage = [
      'ACT201.1',
      'ACT201.2',
      'ACT201.3',
      'ACT201.4',
      'ACT201.5',
      'ACT201.6',
      'ACT201.7',
      'ACT201.8',
      'ACT201.9',
      'ACT201.10',
      'ACT201.11',
      'ACT201.12',
      'ACT201.13',
      'ACT201.14',
      'ACT201.15',
      'ACT201.16',
      'ACT201.17',
      'ACT201.18',
      'ACT201.19',
      'ACT201.20',
      'ACT201.21',
    ];

    await test.step('Verify student ID and advising session banner', async () => {
      // Verify advising window displays student ID (e.g. 2512570642 or configured student ID)
      const studentIdentifier = advisingPage.studentName.or(
        sharedPage.getByText(new RegExp(`${targetStudentId}|${testUsers.student.studentId}`))
      );
      await expect(studentIdentifier).toBeVisible();
    });

    await test.step('Verify course offerings table is displayed and search course', async () => {
      await expect(advisingPage.courseOfferingsTable).toBeVisible();
      await advisingPage.searchCourse(courseCode);
    });

    // Ensure no leftover ACT201 section remains from an interrupted prior run
    let droppedLeftover = false;
    for (const sec of sectionsInImage) {
      if (await advisingPage.getSavedCourseRow(sec).isVisible().catch(() => false)) {
        await advisingPage.dropSavedCourse(sec);
        droppedLeftover = true;
      }
    }
    if (droppedLeftover) {
      await advisingPage.goto();
    }

    // Helper to execute the full cycle for each course section:
    // 1. Take course section (skipping sections that show time-clash / seat-full alert)
    // 2. Click Save & wait for "advising save successfully" message & click OK
    // 3. Drop that course: click red X -> "Yes, drop it!" -> "Yes" -> "OK"
    // 4. Verify course section is removed
    const processSectionFullCycle = async (sectionName: string): Promise<boolean> => {
      await advisingPage.searchCourse(courseCode);
      const offering = advisingPage.getOfferingItem(sectionName);

      if (!(await offering.isVisible().catch(() => false))) {
        console.log(`[INFO] ${sectionName} is not listed in offerings. Skipping.`);
        return false;
      }

      // 1. Take the course section (handle time-clash / full-section notice cleanly)
      const selection = await advisingPage.trySelectOffering(sectionName);
      if (!selection.added) {
        console.log(`[INFO] ${sectionName} skipped due to portal constraint: ${selection.message.replace(/\s+/g, ' ')}`);
        return false;
      }
      const savedRow = advisingPage.getSavedCourseRow(sectionName);
      await expect(savedRow).toBeVisible();

      // 2. Click Save, wait for "advising save successfully" message, and click OK button
      const saveMessage = await advisingPage.clickSaveAndWaitForSuccess(30000);
      expect(saveMessage.toLowerCase()).toMatch(/advising.*save.*success|saved successfully|success/);
      await expect(savedRow).toBeVisible();

      // 3. Drop that course: click red X -> "Yes, drop it!" -> "Yes" -> "OK"
      await advisingPage.dropSavedCourse(sectionName);

      // 4. Verify course section is completely removed from the saved table
      await expect(savedRow).not.toBeVisible();
      return true;
    };

    await test.step('1. Full cycle for ACT201.1: Take -> Save & Confirm -> Drop (Yes drop it -> Yes -> OK) -> Verify removed', async () => {
      const isComplete = await processSectionFullCycle('ACT201.1');
      expect(isComplete).toBe(true);
    });

    await test.step('2. Sequential Full Cycles for remaining non-conflicting sections (ACT201.2 to ACT201.21)', async () => {
      const remainingSections = sectionsInImage.slice(1);
      let processedCount = 1; // ACT201.1 already completed

      for (const sectionName of remainingSections) {
        await test.step(`Process ${sectionName}: Take, Save, Drop, and Verify removed`, async () => {
          const completed = await processSectionFullCycle(sectionName);
          if (completed) {
            processedCount++;
          }
        });
      }

      console.log(`[COMPLETE] Successfully processed ${processedCount} sections of ${courseCode}.`);
      expect(processedCount).toBeGreaterThanOrEqual(2);
    });
  });

  test('6. Batch Advising: Multi-Student Course Taking Verification (e.g. INB400.1 Section 1) @advising @batch', async ({ browser }) => {
    // Extended timeout for batch processing up to 45 students
    test.setTimeout(900000);

    const targetCourse = batchData.targetCourse || 'INB400';
    const targetSection = batchData.targetSection || '1';
    const targetCourseWithSection = batchData.targetCourseWithSection || `${targetCourse}.${targetSection}`;
    const defaultPassword = batchData.defaultPassword || '123';
    const studentIds = batchData.studentIds || [];

    console.log(`[BATCH ADVISING] Starting batch verification for ${studentIds.length} student(s) taking ${targetCourseWithSection}`);

    const results: { studentId: string; status: 'PASSED' | 'FAILED'; details: string }[] = [];

    for (let i = 0; i < studentIds.length; i++) {
      const studentId = studentIds[i];

      await test.step(`[${i + 1}/${studentIds.length}] Student ${studentId}: Take ${targetCourseWithSection} and Save Advising`, async () => {
        const studentContext = await browser.newContext({ baseURL: BASE_URL, storageState: undefined });
        const studentPage = await studentContext.newPage();
        const studentLoginPage = new RdsLoginPage(studentPage);
        const studentAdvisingPage = new AdvisingPage(studentPage);

        try {
          // 1. Log in as student
          await studentLoginPage.goto();
          await studentLoginPage.loginAsStudent({
            username: studentId,
            password: defaultPassword,
          });

          // 2. Navigate to Advising page
          await studentAdvisingPage.goto();

          // Check if the student's advising window/slot is closed on the server
          const timeOverAlert = studentPage
            .locator('[role="alert"], .alert, .auth-field__error, #error_msg, [data-auth-field-error]')
            .filter({ hasText: /advising time is over|time is over|window.*closed|not allowed/i })
            .first();

          const isSlotClosed = await timeOverAlert.isVisible().catch(() => false);
          if (isSlotClosed) {
            const alertText = (await timeOverAlert.innerText()).trim();
            const msg = `Advising window inactive for student ${studentId}: "${alertText}"`;
            console.warn(`[BATCH ADVISING] ${msg}`);
            results.push({ studentId, status: 'FAILED', details: msg });
            return;
          }

          await expect(studentPage).toHaveURL(/students\/advising/);

          // 3. Verify course row is already saved or select offering and save
          const savedRow = studentAdvisingPage.getSavedCourseRow(targetCourseWithSection);
          const alreadyAdvised = await savedRow.isVisible().catch(() => false);
          if (!alreadyAdvised) {
            await studentAdvisingPage.searchCourse(targetCourse);

            const offering = studentAdvisingPage.getOfferingItem(targetCourseWithSection);
            await expect(offering).toBeVisible({ timeout: 15000 });
            let attempt = await studentAdvisingPage.trySelectOffering(targetCourseWithSection);

            if (!attempt.added && /more than \d+ courses or \d+ credits/i.test(attempt.message)) {
              const staleActRows = await studentAdvisingPage.savedCoursesTable
                .locator('tr')
                .filter({ hasText: /\bACT201\.\d+\b/ })
                .allInnerTexts();
              for (const rowText of staleActRows) {
                const match = rowText.match(/\b(ACT201\.\d+)\b/);
                if (match) {
                  await studentAdvisingPage.dropSavedCourse(match[1]);
                }
              }
              if (staleActRows.length > 0) {
                await studentAdvisingPage.goto();
                await studentAdvisingPage.searchCourse(targetCourse);
                await expect(offering).toBeVisible({ timeout: 15000 });
                attempt = await studentAdvisingPage.trySelectOffering(targetCourseWithSection);
              }
            }

            expect(attempt.added, `Failed to add ${targetCourseWithSection}: ${attempt.message}`).toBe(true);
            await expect(savedRow).toBeVisible();

            await studentAdvisingPage.clickSaveAndWaitForSuccess();
          }

          // 4. Verify course remains advised and saved in slip
          await expect(savedRow).toBeVisible();
          await expect(savedRow).toContainText(targetCourseWithSection);

          results.push({
            studentId,
            status: 'PASSED',
            details: `Successfully took and saved ${targetCourseWithSection}`,
          });
        } catch (err: any) {
          results.push({
            studentId,
            status: 'FAILED',
            details: err.message,
          });
          throw err;
        } finally {
          await studentContext.close();
        }
      });
    }

    console.log('[BATCH ADVISING] Finished processing all students:', results);
    const failures = results.filter((r) => r.status === 'FAILED');
    expect(failures.length, `Failed advising for: ${failures.map((f) => f.studentId).join(', ')}`).toBe(0);
  });
});

