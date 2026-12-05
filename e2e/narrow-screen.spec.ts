import { expect, test } from '@playwright/test';

test('switches between the fallback and the portfolio at 1440px', async ({ page }) => {
  await page.setViewportSize({ width: 1439, height: 900 });
  await page.goto('/en/floor/3');
  const fallback = page.getByRole('heading', { name: 'Mobile version in development...' });
  await expect(fallback).toBeVisible();
  await expect(page.getByRole('link', { name: 'Message on Telegram' })).toBeVisible();
  await expect(page.locator('.wide-screen')).toBeHidden();

  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(fallback).toBeHidden();
  await expect(page.locator('.wide-screen')).toHaveCSS('display', 'block');

  await page.setViewportSize({ width: 320, height: 570 });
  await page.goto('/ru');
  await expect(
    page.getByRole('heading', { name: 'Мобильная версия в разработке...' }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
