import { test, expect } from '@playwright/test';

test.describe('Database E2E Tests', () => {
  test('User signup and profile update flow', async ({ page }) => {
    await page.goto('/signup');
    await page.fill('#username', 'testuser');
    await page.fill('#email', 'test@example.com');
    await page.fill('#password', 'password');
    await page.click('button[type=submit]');

    await expect(page).toHaveURL('/profile');

    await page.goto('/profile/edit');
    await page.fill('#email', 'updated@example.com');
    await page.click('button[type=submit]');

    await expect(page.locator('#email')).toHaveText('updated@example.com');
  });

  test('Post creation and deletion', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'password');
    await page.click('button[type=submit]');

    await page.goto('/post/create');
    await page.fill('#content', 'This is a test post');
    await page.click('button[type=submit]');

    const postLocator = page.locator('text=This is a test post');
    await expect(postLocator).toBeVisible();

    await page.click('button[data-testid=delete-post]');
    await expect(postLocator).toBeHidden();
  });
});