import { test, expect } from '@playwright/test';

test('User registration and login flow', async ({ page }) => {
  await page.goto('http://localhost:3000/register');

  await page.fill('input[name="username"]', 'e2eUser');
  await page.fill('input[name="email"]', 'e2e@example.com');
  await page.fill('input[name="password"]', 'e2epass');
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL(/\/dashboard/);

  await page.goto('http://localhost:3000/login');
  await page.fill('input[name="email"]', 'e2e@example.com');
  await page.fill('input[name="password"]', 'e2epass');
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL(/\/dashboard/);
});