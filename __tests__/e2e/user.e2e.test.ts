import { test, expect } from '@playwright/test';

test.describe('User Profile', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'Password123');
    await page.click('button[type="submit"]');
  });

  test('should allow a user to update profile', async ({ page }) => {
    await page.goto('/profile');
    await page.fill('input[name="bio"]', 'This is my updated bio.');
    await page.click('button[type="submit"]');

    await expect(page.locator('text=Profile updated successfully')).toBeVisible();
    await expect(page.locator('text=This is my updated bio.')).toBeVisible();
  });

  test('should allow a user to follow another user', async ({ page }) => {
    await page.goto('/users');
    await page.click('text=Follow', { hasText: 'John Doe' });

    await expect(page.locator('text=Following')).toBeVisible();
  });

  test('should display user analytics dashboard', async ({ page }) => {
    await page.goto('/dashboard');

    await expect(page.locator('text=Your Analytics')).toBeVisible();
    await expect(page.locator('text=Posts:')).toBeVisible();
  });
});