const { test, expect } = require('@playwright/test');

test('OrangeHRM Login Test', async ({ page }) => {
  // Step 1: Go to OrangeHRM login page
  await page.goto('https://opensource-demo.orangehrmlive.com');

  // Step 2: Verify Page Title
  await expect(page).toHaveTitle(/OrangeHRM/);

  // Step 3: Enter Username
  await page.fill('input[name="username"]', 'Admin');

  // Step 4: Enter Password
  await page.fill('input[name="password"]', 'admin123');

  // Step 5: Click Login
  await page.click('button[type="submit"]');

  // Step 6: Verify Dashboard Page after Login
  await expect(page).toHaveURL(/dashboard/);
});
