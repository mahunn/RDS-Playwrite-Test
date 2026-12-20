const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ storageState: 'playwright/.auth/student.json' });
  const page = await context.newPage();

  console.log('--- Course Exclusion ---');
  await page.goto('http://10.102.11.254/rds_live_php84/bpm/CourseExclusion');
  await page.waitForLoadState('networkidle');
  console.log('Exclusion URL:', page.url());
  console.log('Exclusion text:', (await page.locator('body').innerText()).substring(0, 500));

  console.log('--- Course Inclusion ---');
  await page.goto('http://10.102.11.254/rds_live_php84/bpm/CourseInclusion');
  await page.waitForLoadState('networkidle');
  console.log('Inclusion URL:', page.url());
  console.log('Inclusion text:', (await page.locator('body').innerText()).substring(0, 500));

  console.log('--- Semester Drop ---');
  await page.goto('http://10.102.11.254/rds_live_php84/bpm/SemesterDrop');
  await page.waitForLoadState('networkidle');
  console.log('Drop URL:', page.url());
  console.log('Drop text:', (await page.locator('body').innerText()).substring(0, 500));

  await browser.close();
})().catch(console.error);

