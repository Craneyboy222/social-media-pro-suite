import { test, expect } from '@playwright/test';

// Sets up user profile tests

test.describe('User Profile End-to-End Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Assume user is logged in before each test
    await page.goto('/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'securepassword123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('User can update profile information', async ({ page }) => {
    await page.goto('/profile');
    await page.fill('input[name="bio"]', 'This is my updated bio');
    await page.click('button[type="submit"]');
    await expect(page.locator('.success-message')).toHaveText('Profile updated successfully');
  });

  test('User can customize privacy settings', async ({ page }) => {
    await page.goto('/privacy-settings');
    await page.check('input[name="private-profile"]');
    await page.click('button[type="submit"]');
    await expect(page.locator('.success-message')).toHaveText('Privacy settings updated');
  });

  test('User can view analytics dashboard', async ({ page }) => {
    await page.goto('/analytics');
    await expect(page.locator('.analytics-chart')).toBeVisible();
  });
});