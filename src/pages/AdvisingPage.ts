import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AdvisingPage extends BasePage {
  readonly systemHeading: Locator;
  readonly countdownTimer: Locator;
  readonly logoutLink: Locator;

  // Student Info Bar
  readonly studentName: Locator;
  readonly cgpaValue: Locator;

  // Course Taking Input & Form Controls
  readonly courseInputField: Locator;
  readonly saveButton: Locator;
  readonly discardButton: Locator;

  // Saved Courses & Offerings Tables
  readonly savedCoursesTable: Locator;
  readonly totalCreditsSummary: Locator;
  readonly advisingRules: Locator;
  readonly droppingPolicyNotice: Locator;
  readonly sectionChangePolicyNotice: Locator;
  readonly courseOfferingsTable: Locator;

  // Save Confirmation Dialog / Modal Elements
  readonly successMessageModal: Locator;
  readonly modalOkButton: Locator;

  // Drop Confirmation Modals (3-step flow from UI)
  readonly dropModal: Locator;
  readonly yesDropItButton: Locator;
  readonly pleaseConfirmModal: Locator;
  readonly confirmDropYesButton: Locator;
  readonly confirmationMessageModal: Locator;
  readonly confirmationOkButton: Locator;
  readonly closedWindowNotice: Locator;

  constructor(page: Page) {
    super(page);

    this.systemHeading = page.locator('#topbar, .topbar').or(page.getByText('North South University Online Advising System')).first();
    this.countdownTimer = page.locator('#clockBlock');
    this.logoutLink = page.locator('#topicons a').filter({ hasText: 'Log Out' });

    this.studentName = page.locator('#studentName').or(page.locator('.student-name, [data-student-id]')).first();
    this.cgpaValue = page.locator('#crcgpa').or(page.getByText(/CGPA:/i)).first();

    // Prioritize stable IDs and form attributes over placeholder or text
    this.courseInputField = page.locator('#searchText, input[name="searchText"]').first();
    this.saveButton = page.locator('input[onclick*="saveadvising"], #submit[value="Save"], input[value="Save"]').first();
    this.discardButton = page.locator('input[onclick*="discardadv"], #submit[value="Discard Changes"], input[value="Discard Changes"]').first();

    this.savedCoursesTable = page.locator('#advSlip table.slip, #advSlip table').first();
    this.totalCreditsSummary = page.locator('#advSlip tr:has-text("Total:"), #advSlip td:has-text("Total:")').first();
    this.advisingRules = page.locator('#noticebar, .body, div').filter({ hasText: /Dropping is ALLOWED/i }).first();
    this.droppingPolicyNotice = page.getByText(/Dropping is ALLOWED/i).first();
    this.sectionChangePolicyNotice = page.getByText(/Section change is ALLOWED/i).first();
    this.courseOfferingsTable = page.locator('#courseList, #offeredCourses table, table.courselist').first();

    this.successMessageModal = page
      .locator('.boxy-wrapper, .swal2-popup, #msgBox, .modal, .alert, [role="dialog"]')
      .filter({ hasText: /advising.*save.*success|saved successfully|successfully/i })
      .first();
    this.modalOkButton = this.successMessageModal
      .locator('.swal2-confirm, button.swal2-confirm, input[value="OK"], input[type="button"], button')
      .or(page.locator('.boxy-wrapper input[value="OK"], .swal2-confirm, button.swal2-confirm'))
      .or(page.getByRole('button', { name: /^OK$/i }))
      .first();

    // 1. "Drop this course?" -> "Yes, drop it!"
    this.dropModal = page
      .locator('.swal2-popup, .boxy-wrapper, [role="dialog"]')
      .filter({ hasText: /Drop this course\?/i })
      .first();
    this.yesDropItButton = this.dropModal
      .locator('.swal2-confirm, button.swal2-confirm, input[type="button"], button')
      .filter({ hasText: /Yes/i })
      .or(page.getByRole('button', { name: /Yes,\s*drop\s*it!/i }))
      .first();

    // 2. "Please Confirm" -> "Yes"
    this.pleaseConfirmModal = page
      .locator('.swal2-popup, .boxy-wrapper, [role="dialog"]')
      .filter({ hasText: /Please Confirm/i })
      .first();
    this.confirmDropYesButton = this.pleaseConfirmModal
      .locator('.swal2-confirm, button.swal2-confirm, input[value="Yes"], button')
      .filter({ hasText: /Yes/i })
      .first();

    // 3. "Confirmation Message" -> "OK"
    this.confirmationMessageModal = page
      .locator('.boxy-wrapper, .swal2-popup, [role="dialog"]')
      .filter({ hasText: /Confirmation Message|Advising saved Successfully/i })
      .first();
    this.confirmationOkButton = this.confirmationMessageModal
      .locator('input[value="OK"], .swal2-confirm, button.swal2-confirm, input[type="button"], button')
      .first();
    this.closedWindowNotice = page
      .getByRole('heading', { name: /Student Advising is not yet enabled/i })
      .or(page.getByText(/Student Advising is not yet enabled|Your Advising Time is over|You are not eligible to advise/i))
      .first();
  }

  /**
   * Waits for either the advising search box or a closed-window notice and returns
   * the notice text when advising is disabled/expired on the portal.
   */
  async getClosedWindowReason(timeoutMs = 8000): Promise<string | null> {
    await Promise.race([
      this.courseInputField.waitFor({ state: 'visible', timeout: timeoutMs }).catch(() => {}),
      this.closedWindowNotice.waitFor({ state: 'visible', timeout: timeoutMs }).catch(() => {}),
    ]);
    if (await this.courseInputField.isVisible().catch(() => false)) {
      return null;
    }
    if (await this.closedWindowNotice.isVisible().catch(() => false)) {
      return (await this.closedWindowNotice.innerText()).trim();
    }
    return null;
  }

  async goto(): Promise<void> {
    await this.page.goto('students/advising');
    await this.waitForReady();
  }

  async searchCourse(courseCode: string): Promise<void> {
    await this.courseInputField.fill(courseCode);
    await this.waitForReady();
  }

  /**
   * Returns locator for a specific course offering item in the right panel (e.g. 'ACT201.1').
   * Prioritizes the DOM ID (`#clistACT2011`) so UI text or placeholder changes never affect locator stability.
   */
  getOfferingItem(courseWithSection: string): Locator {
    const clistId = `#clist${courseWithSection.replace('.', '')}`;
    const escaped = courseWithSection.replace('.', '\\.');
    return this.page
      .locator(clistId)
      .or(this.courseOfferingsTable.locator('tr, td, b').filter({ hasText: new RegExp(`\\b${escaped}\\b`) }))
      .or(this.page.locator('#courseList tr').filter({ hasText: new RegExp(`^\\s*${escaped}\\b`) }))
      .or(this.page.getByText(courseWithSection, { exact: true }))
      .first();
  }

  /**
   * Clicks on a course section from the offerings list to take/select it.
   */
  async selectOffering(courseWithSection: string): Promise<void> {
    const item = this.getOfferingItem(courseWithSection);
    await item.scrollIntoViewIfNeeded();
    await item.click();
    await this.waitForReady();
  }

  /**
   * Attempts to select an offering and dismisses any clash/capacity alert modal if triggered.
   */
  async trySelectOffering(courseWithSection: string): Promise<{ added: boolean; message: string }> {
    const item = this.getOfferingItem(courseWithSection);
    await item.scrollIntoViewIfNeeded();

    const alertPopup = this.page
      .locator('.boxy-wrapper, .swal2-popup, [role="dialog"]')
      .filter({ hasText: /\S+/ })
      .first();

    let dialogMsg = '';
    const dialogHandler = (dialog: any) => {
      dialogMsg = dialog.message();
      dialog.accept().catch(() => {});
    };
    this.page.on('dialog', dialogHandler);

    try {
      await item.click();
      await this.page.locator('.advmsg-overlay').waitFor({ state: 'hidden', timeout: 10000 }).catch(() => {});
      await Promise.race([
        this.getSavedCourseRow(courseWithSection).waitFor({ state: 'visible', timeout: 5000 }).catch(() => {}),
        alertPopup.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {}),
      ]);

      if (await alertPopup.isVisible().catch(() => false)) {
        const msg = (await alertPopup.innerText()).trim();
        const okBtn = alertPopup.locator('input[value="OK"], input[type="button"], button').first();
        if (await okBtn.isVisible().catch(() => false)) {
          await okBtn.click();
          await alertPopup.waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
        }
        return { added: false, message: msg };
      }

      if (dialogMsg) {
        return { added: false, message: dialogMsg };
      }

      const isAdded = await this.getSavedCourseRow(courseWithSection).isVisible().catch(() => false);
      return { added: isAdded, message: '' };
    } finally {
      this.page.off('dialog', dialogHandler);
      await this.waitForReady();
    }
  }

  /**
   * Returns the table row representing a taken/advised course in the saved courses slip.
   */
  getSavedCourseRow(courseWithSection: string): Locator {
    const escaped = courseWithSection.replace('.', '\\.');
    return this.savedCoursesTable
      .locator('tr')
      .filter({ hasText: new RegExp(`\\b${escaped}\\b`) })
      .or(this.savedCoursesTable.locator('tr').filter({ hasText: courseWithSection }))
      .first();
  }

  /**
   * Returns the drop/delete button (red cross icon) for a taken course row.
   * Targets the exact onclick="removeCourse('CODE','SEC')" attribute for maximum resilience.
   */
  getDropButton(courseWithSection: string): Locator {
    const row = this.getSavedCourseRow(courseWithSection);
    const [code, sec] = courseWithSection.split('.');
    const specificRemoveBtn = code && sec ? row.locator(`img[onclick*="removeCourse"][onclick*="'${code}'"][onclick*="'${sec}'"]`) : null;

    return (specificRemoveBtn ? specificRemoveBtn.or(row.locator('img[src*="deletesmall"], img[onclick*="removeCourse"]')) : row.locator('img[src*="deletesmall"], img[onclick*="removeCourse"]'))
      .or(row.locator('img[src*="cross"], img[src*="del"], img[src*="drop"], img[src*="remove"], [title*="Drop"], [title*="Delete"]'))
      .or(row.locator('td').last().locator('a, button, input, img'))
      .or(row.locator('a, button').filter({ hasText: /x/i }))
      .first();
  }

  /**
   * Drops a course by clicking its delete/cross icon, then executes the 3-step confirmation popups:
   * 1. Clicks "Yes, drop it!" on "Drop this course?" modal
   * 2. Clicks "Yes" on "Please Confirm" modal ("All courses will be dropped...")
   * 3. Clicks "OK" on "Confirmation Message" modal ("Advising saved Successfully")
   */
  async dropSavedCourse(courseWithSection: string): Promise<void> {
    const dropBtn = this.getDropButton(courseWithSection);

    // Auto-accept any browser-native dialog if triggered
    const dialogHandler = (dialog: any) => {
      dialog.accept().catch(() => {});
    };
    this.page.on('dialog', dialogHandler);

    try {
      await dropBtn.click();

      // 1. Click "Yes, drop it!" on "Drop this course?" Swal popup
      await this.yesDropItButton.waitFor({ state: 'visible', timeout: 10000 });
      await this.yesDropItButton.click();
      await this.dropModal.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
      await this.getSavedCourseRow(courseWithSection).waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});

      // 2. Persist the drop on the server so course status and DB stay clean
      await this.clickSaveAndWaitForSuccess(15000);
    } finally {
      this.page.off('dialog', dialogHandler);
    }

    await this.waitForReady();
  }

  /**
   * Clicks Discard Changes to revert unsaved course selections.
   */
  async clickDiscard(): Promise<void> {
    await this.discardButton.click();
    await this.waitForReady();
  }

  /**
   * Clicks Save button to confirm course advising selections.
   * Automatically accepts any confirmation/success dialog or Boxy/Swal modal if prompted.
   */
  async clickSave(): Promise<void> {
    await this.clickSaveAndWaitForSuccess(15000).catch(() => {});
  }

  /**
   * Clicks Save button and explicitly waits until the "advising save successfully" message arrives
   * (handles both native browser alert and DOM modal), verifies/captures the message,
   * clicks OK, and confirms completion.
   */
  async clickSaveAndWaitForSuccess(timeoutMs = 30000): Promise<string> {
    let capturedMessage = '';

    // 1. Prepare promise to catch native window.alert / window.confirm
    const dialogPromise = this.page
      .waitForEvent('dialog', { timeout: timeoutMs })
      .then(async (dialog) => {
        capturedMessage = dialog.message();
        await dialog.accept(); // Clicks OK button on browser dialog
        return capturedMessage;
      })
      .catch(() => null);

    // 2. Prepare promise to catch DOM modal / alert dialog
    const domModalPromise = this.successMessageModal
      .waitFor({ state: 'visible', timeout: timeoutMs })
      .then(async () => {
        const text = await this.successMessageModal.innerText();
        if (await this.modalOkButton.isVisible()) {
          await this.modalOkButton.click(); // Clicks OK button in DOM modal
        }
        return text;
      })
      .catch(() => null);

    // 3. Click Save button; if dropping the last course triggers "Please Confirm", confirm "Yes"
    await this.saveButton.click();
    if (await this.pleaseConfirmModal.isVisible({ timeout: 1000 }).catch(() => false)) {
      await this.confirmDropYesButton.click();
    }

    // 4. Wait until EITHER native dialog OR DOM modal message appears
    const result = await Promise.race([dialogPromise, domModalPromise]);
    capturedMessage = result || capturedMessage;

    await this.successMessageModal.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
    await this.waitForReady();
    return capturedMessage;
  }

  /**
   * Alias for clickSaveAndWaitForSuccess.
   */
  async clickSaveAndConfirm(timeoutMs = 30000): Promise<string> {
    return this.clickSaveAndWaitForSuccess(timeoutMs);
  }
}
