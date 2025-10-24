const { test, expect } = require('@playwright/test');

test('Login to rahulshettyacademy and verify URL', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'learning');
  await page.click('#signInBtn');
  await page.waitForNavigation();
  // Check if the URL contains 'shop'
  await expect(page).toHaveURL(/.*shop.*/);
});
