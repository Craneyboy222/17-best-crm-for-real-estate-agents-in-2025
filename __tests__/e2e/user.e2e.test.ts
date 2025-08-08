import { test, expect } from '@playwright/test';

test.describe('User Management Tests', () => {
  test('should update user profile', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'SecurePassword123');
    await page.click('button[type="submit"]');
    await page.goto('/profile');
    await page.fill('input[name="name"]', 'Updated User');
    await page.click('button[type="submit"]');
    await expect(page.locator('input[name="name"]').inputValue()).toBe('Updated User');
  });
});