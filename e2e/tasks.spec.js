import { test, expect } from '@playwright/test';

test('create and complete a task', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Назва завдання').fill('E2E HTML');
  await page.getByRole('button', { name: 'Додати' }).click();
  await expect(page.getByRole('status')).toHaveText('Завдання додано');
  await page.getByRole('button', { name: 'Завершити E2E HTML' }).click();
  await expect(page.getByText('E2E HTML — виконано', { exact: true }))
    .toBeVisible();
});

test('rejects short title', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Назва завдання').fill('ab');
  await page.getByRole('button', { name: 'Додати' }).click();
  await expect(page.getByRole('status')).toHaveText('Некоректна назва');
});