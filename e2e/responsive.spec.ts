import { test, expect } from '@playwright/test';
import { prepare, snapshot, offScreenElements } from './helpers';

// Phone (small / common), tablet portrait / landscape, laptop, large desktop.
const WIDTHS = [320, 375, 768, 1024, 1440, 1920];
const PAGES = ['/confidentialite', '/nouveautes', '/nouveautes/article-1', '/secondaire'];
// Screenshots kept for review at three representative sizes only.
const SNAPSHOT_WIDTHS = [320, 768, 1440];

for (const path of PAGES) {
  for (const width of WIDTHS) {
    test(`${path} fits a ${width}px screen`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const errors = await prepare(page);
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      expect(await offScreenElements(page)).toEqual([]);

      if (SNAPSHOT_WIDTHS.includes(width)) {
        await snapshot(page, `${path.replace(/^\//, '').replace(/\//g, '-')}-${width}`);
      }
      expect(errors).toEqual([]);
    });
  }
}
