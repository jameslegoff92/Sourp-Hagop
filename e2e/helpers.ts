import type { Page } from '@playwright/test';

// Skips the PageLoader intro splash and, unless asked, the cookie notice,
// using the same storage flags the app itself sets. Returns the list of
// console errors / uncaught exceptions seen, for `expect(errors).toEqual([])`.
export async function prepare(page: Page, { cookieNotice = false } = {}) {
  await page.addInitScript((showNotice) => {
    sessionStorage.setItem('siteLoaded', 'true');
    if (!showNotice) localStorage.setItem('cookieNoticeAcknowledged', 'true');
  }, cookieNotice);
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

// Visible headings, text, links, media and controls that run past the screen
// edge. Catches what a body overflow-x:hidden hides from scrollWidth checks.
// `ignore`: a selector for areas that scroll sideways by design (carousels).
export async function offScreenElements(page: Page, ignore = '') {
  return page.evaluate((ignore) =>
    [...document.querySelectorAll('h1, h2, h3, h4, p, li, a, button, img, input, figure, iframe')]
      .filter((el) => {
        if (ignore && el.closest(ignore)) return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.right > window.innerWidth + 1 || r.left < -1);
      })
      .map((el) => `${el.tagName}.${el.className}`.slice(0, 80)),
  ignore);
}

// Full-page screenshot for the implementation report (gitignored folder).
// Scrolls first so whileInView animations have played.
export async function snapshot(page: Page, name: string) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  // Lazy images start loading once scrolled into view - wait until decoded.
  await page.waitForFunction(() => [...document.images].every((img) => img.complete));
  await page.evaluate(() => Promise.all([...document.images].map((img) => img.decode().catch(() => {}))));
  await page.waitForTimeout(400);
  await page.screenshot({ path: `e2e/screenshots/${name}.png`, fullPage: true });
}
