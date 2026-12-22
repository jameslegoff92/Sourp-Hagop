import { test, expect } from '@playwright/test';
import { prepare, snapshot } from './helpers';

test.describe('Article', () => {
  test('matches the maquette: hero, lead, images, video, gallery, navigation', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    const errors = await prepare(page);
    await page.goto('/nouveautes/article-1');

    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lorem ipsum dolor sit amet, consectetur adipiscing elit');
    await expect(page.getByText('Événements').first()).toBeVisible();
    await expect(page.getByText('15 décembre 2026')).toBeVisible();
    await expect(page.getByText('Par [Auteur]')).toBeVisible();

    const main = page.locator('main');
    await expect(main.locator('figcaption')).toHaveText([
      'Lorem ipsum dolor sit amet', 'Lorem ipsum dolor sit amet', 'Lorem ipsum dolor sit amet, consectetur',
    ]);
    await expect(main.getByRole('heading', { level: 2, name: 'Lorem ipsum dolor sit' })).toBeVisible();
    await expect(main.getByRole('heading', { level: 2, name: 'Galerie photos' })).toBeVisible();
    await expect(main.locator('section.wide img')).toHaveCount(5);

    // Media breaks out of the 720px text column, the video band is full-bleed
    const textWidth = (await main.locator('.body > p').first().boundingBox())!.width;
    const rowWidth = (await main.locator('.body > .wide').boundingBox())!.width;
    const band = (await main.locator('.body > .bleed').boundingBox())!;
    expect(textWidth).toBeLessThanOrEqual(720);
    expect(rowWidth).toBeGreaterThan(textWidth);
    expect(band.x).toBe(0);
    expect(band.width).toBe(page.viewportSize()!.width);

    // Previous only (this is the newest article)
    await expect(main.getByText('← Article précédent')).toBeVisible();
    await expect(main.getByText('Article suivant →')).toHaveCount(0);

    await snapshot(page, 'article-desktop');

    // Video loads nothing from YouTube until play is pressed
    await expect(main.locator('iframe')).toHaveCount(0);
    await main.getByRole('button', { name: 'Lire la vidéo' }).click();
    await expect(main.locator('iframe')).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ?autoplay=1&rel=0');

    await main.getByRole('button', { name: 'Copier le lien' }).click();
    await expect(main.getByRole('button', { name: 'Lien copié' })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(page.url());

    expect(errors.filter((e) => !/youtube|ytimg|google/i.test(e))).toEqual([]);
  });

  test('previous / next / back navigation', async ({ page }) => {
    await prepare(page);
    await page.goto('/nouveautes/article-2');
    await page.getByRole('link', { name: /Article suivant/ }).click();
    await expect(page).toHaveURL(/\/nouveautes\/article-1$/);
    await page.getByRole('link', { name: 'Retour aux nouveautés' }).click();
    // First client navigation to /nouveautes may wait on a dev-server compile.
    await expect(page).toHaveURL(/\/nouveautes$/, { timeout: 30_000 });
  });

  test('Armenian locale keeps the /hy prefix and falls back to French content', async ({ page }) => {
    await prepare(page);
    await page.goto('/hy/nouveautes/article-1');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lorem ipsum dolor sit amet, consectetur adipiscing elit');
    await expect(page.getByRole('link', { name: 'Retour aux nouveautés' })).toHaveAttribute('href', '/hy/nouveautes');
  });

  // Next keeps HTTP 200 here (streamed response - see report); assert the 404
  // page renders and is kept out of search engines instead.
  test('unknown slug renders the 404 page, noindex', async ({ page }) => {
    await prepare(page);
    await page.goto('/nouveautes/does-not-exist');
    await expect(page.getByText('This page could not be found.')).toBeVisible();
    await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
  });
});
