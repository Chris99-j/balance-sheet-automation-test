import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://chris99-j.github.io/balance-sheet/');
  await page.getByRole('button', { name: '+ Add Asset' }).click();
  await page.getByRole('textbox', { name: 'Type' }).click();
  await page.getByRole('textbox', { name: 'Type' }).fill('test');
  await page.getByPlaceholder('Amount').click();
  await page.getByPlaceholder('Amount').fill('1000');
  await page.getByRole('button', { name: '+ Add Liability or Benefit' }).click();
  await page.locator('#liabilities').getByRole('textbox', { name: 'Type' }).click();
  await page.locator('#liabilities').getByRole('textbox', { name: 'Type' }).fill('test2');
  await page.locator('#liabilities').getByPlaceholder('Amount').click();
  await page.locator('#liabilities').getByPlaceholder('Amount').fill('5000');
  await page.getByRole('button', { name: '+ Add Equity' }).click();
  await page.locator('#equity').getByRole('textbox', { name: 'Type' }).click();
  await page.locator('#equity').getByRole('textbox', { name: 'Type' }).fill('test3');
  await page.locator('#equity').getByPlaceholder('Amount').click();
  await page.locator('#equity').getByPlaceholder('Amount').fill('1000');
  await page.getByRole('button', { name: '📐 Calculate' }).click();
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: '📁 Export to Excel' }).click();
  const download = await downloadPromise;
});