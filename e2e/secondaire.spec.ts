import { test, expect } from '@playwright/test';
import { prepare, snapshot } from './helpers';

// Sanity-driven since December 2026; the e2e server shows the placeholder content.
test('secondaire renders every section from Sanity content', async ({ page }) => {
  const errors = await prepare(page);
  await page.goto('/secondaire');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Programme éducatif au secondaire');
  for (const title of ['Notre approche pédagogique', 'Les deux cycles du secondaire', 'En 5e secondaire', 'Un curriculum riche et diversifié', 'Préparés pour réussir']) {
    await expect(page.getByRole('heading', { level: 2, name: title })).toBeVisible();
  }
  await expect(page.getByRole('heading', { level: 4, name: 'Lorem ipsum dolor' })).toBeVisible();
  await expect(page.getByText('SN', { exact: true }).first()).toBeVisible();

  // Course tabs swap the panel
  await expect(page.getByRole('heading', { name: 'Anglais enrichi' })).toBeVisible();
  await page.getByRole('button', { name: 'Langues' }).click();
  await expect(page.getByRole('heading', { name: 'Arménien' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Anglais enrichi' })).toHaveCount(0);

  await snapshot(page, 'secondaire-desktop');
  expect(errors).toEqual([]);
});
