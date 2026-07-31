const { test, expect } = require('@playwright/test');

test('loads Sol assistant and starts guided planning', async ({ page }) => {
  await page.goto('/enhanced-travel-assistant.html');
  await expect(page.getByText('Sol Travel Companion')).toBeVisible();
  await expect(page.getByText('Start with a country')).toBeVisible();
  await expect(page.getByRole('button', { name: /Portugal/ })).toBeVisible();

  await page.getByLabel('Message').fill('I want to visit Portugal');
  await page.getByRole('button', { name: '➤' }).click();

  await expect(page.getByRole('button', { name: /Lisbon/ })).toBeVisible();
  await page.getByRole('button', { name: /Lisbon/ }).click();
  await expect(page.getByText(/When are you planning to travel/)).toBeVisible();
  await expect(page.locator('#summaryDestination')).toHaveText('Lisbon');
});
