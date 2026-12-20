import { Page } from '@playwright/test';
import { test, expect } from '../../src/fixtures/base';
import { BASE_URL } from '../../src/utils/config';
import { RdsLoginPage } from '../../src/pages/RdsLoginPage';
import { RdsChairmanHomePage } from '../../src/pages/RdsChairmanHomePage';
import { RdsChairmanSectionSeatPage } from '../../src/pages/RdsChairmanSectionSeatPage';
import chairmanData from '../data/rds-chairman-data.json';

test.describe('Chairman > Section Seat Capacity (Section Wise)', () => {
  let sharedPage: Page;
  let chairHome: RdsChairmanHomePage;
  let sectionSeatPage: RdsChairmanSectionSeatPage;

  test.beforeAll(async ({ browser }) => {
    const context = await browser.newContext({ baseURL: BASE_URL });
    sharedPage = await context.newPage();
    const loginPage = new RdsLoginPage(sharedPage);
    await loginPage.goto();
    chairHome = await loginPage.loginAsChairman(chairmanData.chairmen.ece);
    sectionSeatPage = await chairHome.navigateToSectionSeat();
    await sectionSeatPage.searchSection(
      chairmanData.testCourse.courseCode,
      chairmanData.testCourse.section
    );
  });

  test.afterAll(async () => {
    await sharedPage?.context()?.close();
  });

  test('1. Search section, increase seat calculation, Request By, and OTP dry-run @smoke @chairman', async () => {
    await test.step('Verify CSE115 Section 1 search results and policy banner', async () => {
      await expect(sectionSeatPage.pageHeading).toBeVisible();
      await expect(sharedPage).toHaveURL(/faculty\/chairman\/sectionSeat\?semesterCode=271&courseCode=CSE115&section=1/);
      await expect(sectionSeatPage.policyBanner).toBeVisible();
    });

    await test.step('Verify table headers including Request By', async () => {
      await expect(sectionSeatPage.tableRows).toHaveCount(1);
      await expect(sectionSeatPage.tableHeaders.nth(7)).toContainText(/Increase Seat/i);
      await expect(sectionSeatPage.tableHeaders.nth(8)).toContainText(/New Capacity/i);
      await expect(sectionSeatPage.tableHeaders.nth(9)).toContainText(/Request By/i);
    });

    await test.step('Increase seat by +2 and verify New Capacity updates live', async () => {
      const currentCapacity = Number(await sectionSeatPage.tableRows.first().locator('td').nth(6).innerText());
      await sectionSeatPage.setIncreaseSeats('2', 'QA Dry Run');
      await expect(sectionSeatPage.newCapacityInput).toHaveValue(String(currentCapacity + 2));
      await expect(sectionSeatPage.requestByInput).toHaveValue('QA Dry Run');
    });

    await test.step('Click Save and verify OTP verification modal (Email/SMS) dry-run', async () => {
      await sectionSeatPage.clickSave();
      await expect(sectionSeatPage.verificationDialog).toBeVisible();
      await expect(sectionSeatPage.verificationDialogHeading).toBeVisible();
      await expect(sectionSeatPage.emailRadio).toBeChecked();
      await expect(sectionSeatPage.verificationDialog.getByText('SMS', { exact: true })).toBeVisible();

      await sectionSeatPage.verificationDialog.getByText('SMS', { exact: true }).click();
      await expect(sectionSeatPage.smsRadio).toBeChecked();
      await expect(sectionSeatPage.sendCodeButton).toBeVisible();
      await expect(sectionSeatPage.sendCodeButton).toBeEnabled();

      await sectionSeatPage.cancelOtpDialog();
      await expect(sectionSeatPage.verificationDialog).not.toBeVisible();
    });
  });

  test('2. Blank save validation @regression @chairman', async () => {
    await sectionSeatPage.increaseSeatInput.fill('');
    await sectionSeatPage.clickSave();
    const openedOnBlank = await sectionSeatPage.verificationDialog
      .waitFor({ state: 'visible', timeout: 2000 })
      .then(() => true)
      .catch(() => false);
    if (openedOnBlank) {
      await sectionSeatPage.cancelOtpDialog();
    }
    expect(openedOnBlank, 'Blank Increase Seat should not open OTP save modal').toBe(false);
  });

  test('3. Exceeding max limit (45 seats) validation @regression @chairman', async () => {
    await sectionSeatPage.setIncreaseSeats('50');
    const newCapVal = Number(await sectionSeatPage.newCapacityInput.inputValue());
    if (newCapVal > 45) {
      await sectionSeatPage.clickSave();
      const openedAboveMax = await sectionSeatPage.verificationDialog
        .waitFor({ state: 'visible', timeout: 2000 })
        .then(() => true)
        .catch(() => false);
      if (openedAboveMax) {
        await sectionSeatPage.cancelOtpDialog();
      }
      expect(openedAboveMax, 'New Capacity > 45 should be blocked before OTP modal').toBe(false);
    } else {
      expect(newCapVal).toBeLessThanOrEqual(45);
    }
  });

  test('4. Increase Seat rejects negative values and ignores mouse wheel scroll @regression @chairman', async () => {
    await test.step('Verify mouse wheel scroll over Increase Seat input does not alter seat value', async () => {
      await sectionSeatPage.setIncreaseSeats('3');
      await sectionSeatPage.increaseSeatInput.focus();
      const box = await sectionSeatPage.increaseSeatInput.boundingBox();
      if (box) {
        await sharedPage.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
        await sharedPage.mouse.wheel(0, -120);
      }
      await expect(sectionSeatPage.increaseSeatInput).toHaveValue('3');
    });

    await test.step('Verify Increase Seat does not accept negative delta (-2)', async () => {
      const minAttr = await sectionSeatPage.increaseSeatInput.getAttribute('min');
      await sectionSeatPage.increaseSeatInput.fill('-2');
      const isInvalid = await sectionSeatPage.increaseSeatInput.evaluate(
        (el: HTMLInputElement) => !el.checkValidity() || Number(el.value) >= 0
      );
      expect(minAttr === '0' || isInvalid).toBe(true);
    });
  });
});
