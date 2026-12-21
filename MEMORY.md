# RDS Automation Memory Bank

> **Quick-Reference Single Source of Truth** for AI Agents and Developers working on NSU RDS Automation.
> Consult this file first before analyzing codebase files.

---

## 1. System & Environment
- **Target Portal Base URL:** `http://10.102.11.101:9090/` (configured via gitignored `.env` `BASE_URL=...` or default in `src/utils/config.ts`)
- **Framework:** Playwright (`@playwright/test`) + TypeScript
- **Test Runner Config:** `playwright.config.ts` (`workers: 1`, projects: `setup`, `services`, `service-status`, `student`, `chromium`)
- **CI / GitHub Actions:** Auto-runs on push/PR disabled in `.github/workflows/playwright.yml` (intranet servers unreachable by GitHub cloud runners). Manual run only via `workflow_dispatch`.

---

## 2. Test Users & Credentials (`tests/data/`)
> **Rule:** Log in **ONCE** globally for standard student suites using `tests/auth.setup.ts` (`tests/data/test-users.json`). Isolated tests must pass `storageState: undefined` to `browser.newContext()` so project `storageState` is not inherited.
| Role / Persona | Username | Password | Source / Notes |
|---|---|---|---|
| **Primary Student Account** | `2421534` | `123` | `tests/data/test-users.json` (`Md Rahat Hossain Molla`, `2421534043`, BS in EEE, CGPA `2.04`, Credits Passed `30.00`) |
| **Batch Student Account** | `2512570` | `123` | `tests/data/test-users.json` / `advising-batch-students.json` (`Borshan Andrio Purification`, `2512570642`, CGPA `3.17`) |
| **Multi-Type Student (EEE 43)** | `2625475` | `123` | `tests/data/nsu-multi-dept-matrix.json` (replaces `2625477`, which redirects to `/common/change_password` on `10.102.11.101:9090`) |
| **Faculty** | `sva` | `123` | `tests/data/rds-faculty-data.json` (gated by 2FA `#twofa` on `10.102.11.101:9090`) |
| **Chairmen** | `chair.ece` / `chair.mkt` / `chair.bbt` | `123` | `tests/data/rds-chairman-data.json` (`chair.ece` gated by 2FA `#twofa` on `10.102.11.101:9090`) |

---

## 3. Storage State Paths
Authentication is performed **once** in `tests/auth.setup.ts` using `testUsers.student` (`2421534`) and saved to `playwright/.auth/student.json` (and mirrored to legacy paths). If `student.json` is absent, `src/fixtures/base.ts` (`getAuthenticatedStudentContext`) creates a fresh context with `storageState: undefined`, logs in, and saves `student.json`.

---

## 4. Test Directory Architecture
Tests are grouped under `tests/student/` mirroring RDS portal menus:
```
tests/student/
├── profile/             # Profile, Change Password, Major Declaration
├── advising/            # Advising Window, Advising Slip, Pre-advising, Pre-advised Courses
├── grades/              # Grade History, Course Wise Marks
├── attendance/          # Student attendance records (Landing, Semester Selection, Details & Lecture Logs)
├── faculty-evaluation/  # Faculty Evaluation schedule window & notification alerts
├── service/             # Car Parking, Credit Status, Inclusion, Exclusion, Unlock, Leave, Drop, Waiver, Writing Center, App Status
├── home/                # Home dashboard
├── payments/            # Tuition & fee payments
├── degree/              # Degree audit & graduation
├── course-drop/         # Course drop requests
├── sms-history/         # SMS logs
├── course-request/      # Manual course add requests
├── user-guides/         # RDS manuals
└── logout/              # Session logout
```

---

## 5. Page Objects Index (`src/pages/`)
| Page Object | Corresponding Route | Primary Purpose |
|---|---|---|
| `BasePage.ts` | Shared base | `waitForReady()`, `page` wrapper |
| `RdsLoginPage.ts` / `LoginPage.ts` | `/` | Two-step student/faculty login: Step 1 ("NSU Portal : Login", placeholder "Please enter your username", "Next" button); Step 2 ("Welcome", user display, placeholder "Please enter your password", "Login" button), session takeover handling |
| `RdsStudentLandingPage.ts` | `students/landing` | Main navbar menu navigation for all student portals |
| `StudentProfilePage.ts` | `students/profile` | Personal info, contact details, academic standing |
| `ChangePasswordPage.ts` | `students/change_password` | Password change form |
| `MajorDeclarationPage.ts`| `students/major` | Major declaration & 66-credits requirement alert |
| `AdvisingPage.ts` | `students/advising` | Advising window: search, offerings list, course selection, dropping/discarding, section switching |
| `AdvisingSlipPage.ts` | `students/print_slip/printSlipIndex` | Semester selector & 4-copy advising slip |
| `PreAdvisingPage.ts` | `students/preadvising` | Quiz questionnaire & course selection |
| `PreAdvisedCoursesPage.ts`| `students/preadvising/preAdvisingSlip` | Chosen pre-advised courses slip |
| `RdsGradeHistoryPage.ts` | `students/grade_history` | Summary (CGPA/Credits), Waiver, Transfer, Semester Grade tables, Print button |
| `RdsCourseWiseMarksPage.ts`| `students/grade_history/exam_marks` | Semester dropdown filter, See Marks button, Course/Section tables & breakdown |
| `RdsAttendancePage.ts` | `attendance/attendance/studentAttendanceLanding` | Semester selector, course table, Check Attendance detail view & lecture logs, Back button |
| `RdsFacultyEvaluationPage.ts` | `students/FacultyEvaluation` | Schedule window alert notification & footer brand notice |
| `RdsCourseRequestPage.ts` | `common/feedback/RequestCourse` | Pre-advised course request dropdown & department submission (`SaveRequestedCourses`) |
| `Rds*ServicePage.ts` | `bpm/*` | Parking, Credit Status, Inclusions, Drop, Leave, Waiver, Writing Center, App Status |

---

## 6. Strict Rules & Conventions
1. **Imports:** Always import `test` and `expect` from `src/fixtures/base` (relative path like `../../../src/fixtures/base`), NEVER directly from `@playwright/test`.
2. **Page Objects:** Element locators and actions only. **NO `expect()` inside Page Objects.**
3. **Locators Hierarchy:**
   1. `getByRole` with accessible name
   2. `getByLabel`
   3. `getByPlaceholder`
   4. `getByTestId`
   5. `getByText` for static text
   6. CSS/XPath only when accessible locators cannot match legacy markup.
4. **Assertions:** Web-first assertions only (`await expect(locator).toBeVisible()`). No arbitrary `page.waitForTimeout()` sleeps.

---

## 7. Common Test Commands & Reports
- `npm run test:attendance` — Run student attendance suite
- `npm run test:faculty-eval` — Run faculty evaluation suite
- `npm run test:grades` — Run all grade tests
- `npm run test:grade-history` — Grade history spec
- `npm run test:course-marks` — Course wise marks spec
- `npm run test:profile` — Student profile suite
- `npm run test:slip` — Advising slip suite
- `npm run test:preadvising` — Pre-advising suite
- `npm run test:sms-history` — SMS history service spec
- `npm run test:course-request` — Course request service spec
- `npm run test:service` — All student service request tests
- `npm run report` — Serve native Playwright HTML report (`playwright-report/index.html`)
- Standalone HTML Report: `playwright-report/report.html` (double-clickable directly on `file://` without server)
- `npx tsc --noEmit` — TypeScript typecheck
- `npx playwright test --project=setup --project=student` — Run all non-service student suites
- `npx playwright test --project=setup --project=services --project=service-status` — Run student service suites and application status tracking
- `npx playwright test tests/student/service/application-status.spec.ts --no-deps` — Run application status directly when `services` has a known server blocker (`car-parking.spec.ts`)

---

## 8. Known Portal Behaviors, Fixes & Server Blockers
1. **Conflict-Free URLs (`src/utils/config.ts`):** Do not commit personal URL edits to `src/utils/config.ts`; use gitignored `.env` (`BASE_URL=...`) or `$env:BASE_URL="..."`.
2. **Project `storageState` Inheritance (`src/fixtures/base.ts`, `course-advising.spec.ts`):** Because `student`/`services`/`service-status` projects set `storageState: 'playwright/.auth/student.json'`, any `browser.newContext({ baseURL: BASE_URL })` intended for a clean or secondary-user session MUST pass `storageState: undefined` to avoid `ENOENT` or cookie reuse.
3. **Advising Popups, Time Clashes & Drop Persistence (`src/pages/AdvisingPage.ts`, `advising-slip.spec.ts`, `course-advising.spec.ts`):**
   - `Save` and portal alerts (e.g. `This course time clashes with : ...`, `You can not advise more than 8 courses or 14 credits.`) render in `.boxy-wrapper` (button `input[value="OK"]`) after `.advmsg-overlay` closes; course drop confirmations use `.swal2-popup` (`Yes, drop it!`).
   - Clicking a drop icon (`removeCourse`) updates client state only; `dropSavedCourse()` must call `clickSaveAndWaitForSuccess()` to persist changes in DB before reloading.
   - Sequential `ACT201.1..21` loops use `trySelectOffering()` to detect/dismiss `.boxy-wrapper` clash alerts and skip clashing sections cleanly.
   - Batch advising (`2512570` taking `INB400.1`) hits the 14-credit limit if leftover `ACT201.*` rows remain on the slip; clean up stale `ACT201.*` test rows when that credit-cap alert occurs.
   - When the portal advising window is closed/expired (`Student Advising is not yet enabled.` or `Your Advising Time is over`), `AdvisingPage.getClosedWindowReason()` returns the notice text so advising-window specs skip cleanly instead of timing out for 5 minutes.
4. **Form & Heading Locators on `http://10.102.11.101:9090/`:**
   - `RdsForgotPasswordPage.pageHeading`: matches `getByText(/Forgot Your Password/i)` (`<p>` tag).
   - `PreAdvisedCoursesPage.chosenCoursesHeading`: matches `<h2>` (`Your chosen courses`).
   - `RdsCarParkingPage.addNewButton`: uses `getByRole('button', { name: 'Add New' })` (avoid broad `.page-content a.btn` matching hidden `#btn-scroll-up`).
   - `RdsSemesterDropPage.reasonTextarea`: targets `getByLabel(/Reason to Drop/i)` and `#purpose, textarea[name="purpose"]` (actual field ID/name on `/bpm/semesterDrop` is `purpose`, not `reason`).
   - `RdsCreditStatusUpdatePage` & `RdsLeavePage`: include explicit `getByText(...)` fallback on `pageHeading`.
   - `tests/student/attendance/attendance.spec.ts`: test #3 iterates `courseRows` to find a course with `lectureRows.count() > 0` (dropped/new `ACT201.1` has 0 lecture logs).
   - `tests/student/course-request/course-request.spec.ts`: `navigateToCourseRequest` falls back to `common/feedback/RequestCourse`, accepting either requested-courses heading or pre-advised notice.
   - `tests/student/faculty-evaluation/faculty-evaluation.spec.ts`: match dynamic evaluation schedule date range (`DD-Mon-YYYY to DD-Mon-YYYY`) instead of hardcoded dates.
   - `tests/student/home/student-home.spec.ts`: closed advising check accepts `Student Advising is not yet enabled.` or `Your Advising Time is over` in addition to `You are not eligible to advise`.
   - `RdsStudentLandingPage.navigateToWritingCenter`: wait for `writingCenterSubmenuLink` visibility and `/writing-centers/` navigation instead of `{ force: true }` clicking while Services accordion is still closed.
5. **Known Server-Side Blockers on `http://10.102.11.101:9090/` (Assertions Kept Strict):**
   - `tests/student/service/car-parking.spec.ts`: `POST common/service/carParkingNewRequest` redirects to `carParkingRequestDashboard` with `"No application found"` without persisting the submitted row. Keep `expect(createdRow).toBeVisible()` intact so the server bug stays visible.
   - `tests/faculty/` & `tests/chairman/`: `sva` and `chair.ece` prompt for a `2FA Code` (`#twofa`) on `common/login/preLogin` with no TOTP secret in test data.
