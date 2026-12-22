import { test, expect, type Page } from '@playwright/test';
import { prepare, offScreenElements } from './helpers';

// Homepage "Nouveautés" carousel, right after the calendar section.
const section = (page: Page) => page.getByRole('region', { name: 'NOUVEAUTÉS' });
const currentDot = (page: Page) => section(page).locator('button[aria-current="true"]');

test.describe('Homepage news carousel', () => {
  test('sits after the calendar, shows the latest articles and advances on its own', async ({ page }) => {
    await page.clock.install();
    await prepare(page);
    await page.goto('/');
    const news = section(page);
    await news.scrollIntoViewIfNeeded();

    // Placed right after the calendar section
    // (the calendar is client-only - wait until it has mounted)
    await expect(page.getByRole('heading', { name: 'CALENDRIER' })).toBeVisible();
    const order = await page.evaluate(() => {
      const sections = [...document.querySelectorAll('section')];
      const news = sections.findIndex((s) => s.getAttribute('aria-labelledby') === 'home-news-title');
      return { previous: sections[news - 1]?.textContent?.includes('CALENDRIER') };
    });
    expect(order.previous).toBe(true);

    await expect(news.getByRole('article')).toHaveCount(6);
    await expect(news.getByRole('link', { name: 'Voir toutes les nouveautés' })).toHaveAttribute('href', '/nouveautes');
    // 6 cards, 3 visible at 1280px -> 4 scroll stops
    await expect(news.getByRole('button', { name: /^Position \d sur 4$/ })).toHaveCount(4);
    await expect(currentDot(page)).toHaveAccessibleName('Position 1 sur 4');

    // Autoplay: one card every 6s (mouse away from the carousel)
    await page.mouse.move(0, 0);
    await page.clock.runFor(6_100);
    await expect(currentDot(page)).toHaveAccessibleName('Position 2 sur 4');

    // Pause button stops it
    await news.getByRole('button', { name: 'Mettre le défilement en pause' }).click();
    await page.mouse.move(0, 0);
    await page.clock.runFor(13_000);
    await expect(currentDot(page)).toHaveAccessibleName('Position 2 sur 4');
    await expect(news.getByRole('button', { name: 'Reprendre le défilement' })).toBeVisible();

    // Manual navigation wraps around both ways
    await news.getByRole('button', { name: 'Articles précédents' }).click();
    await expect(currentDot(page)).toHaveAccessibleName('Position 1 sur 4');
    await news.getByRole('button', { name: 'Articles précédents' }).click();
    await expect(currentDot(page)).toHaveAccessibleName('Position 4 sur 4');
    await news.getByRole('button', { name: 'Articles suivants' }).click();
    await expect(currentDot(page)).toHaveAccessibleName('Position 1 sur 4');
  });

  test('no autoplay and no pause button for reduced-motion users', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.clock.install();
    await prepare(page);
    await page.goto('/');
    await section(page).scrollIntoViewIfNeeded();
    await expect(section(page).getByRole('button', { name: /pause/ })).toHaveCount(0);
    await page.clock.runFor(13_000);
    await expect(currentDot(page)).toHaveAccessibleName('Position 1 sur 4');
  });

  for (const width of [320, 768, 1440]) {
    test(`fits a ${width}px screen`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await prepare(page);
      await page.goto('/');
      const news = section(page);
      await news.scrollIntoViewIfNeeded();
      await expect(news.getByRole('article').first()).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      // Cards beyond the first sit off-screen by design (the track scrolls).
      expect(await offScreenElements(page, 'ul[aria-live]')).toEqual([]);
      await page.waitForTimeout(800);
      await news.screenshot({ path: `e2e/screenshots/home-news-${width}.png` });
    });
  }
});
