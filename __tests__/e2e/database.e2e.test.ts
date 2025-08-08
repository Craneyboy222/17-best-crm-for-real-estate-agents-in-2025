import { test, expect } from '@playwright/test';

test.describe('Database End-to-End Tests', () => {
  test('should create and retrieve a lead', async ({ page }) => {
    await page.goto('/leads');
    await page.fill('input[name="name"]', 'John Doe');
    await page.fill('input[name="email"]', 'john@example.com');
    await page.click('button[type="submit"]');

    const leadName = await page.innerText('.lead-name');
    expect(leadName).toBe('John Doe');
  });

  // Add more end-to-end tests covering various user flows...
});