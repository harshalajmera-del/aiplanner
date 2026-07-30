const { test, expect } = require('@playwright/test');

test('Aria starts uncluttered and narrows a broad destination', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText("I'm Aria.")).toBeVisible();
  await expect(page.getByText('Trip workspace appears after you start chatting')).toBeVisible();
  await expect(page.getByText('Draft itinerary')).toHaveCount(0);

  await page.getByLabel('Message Aria').fill('Portugal');
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByRole('button', { name: 'Lisbon' })).toBeVisible();
});
