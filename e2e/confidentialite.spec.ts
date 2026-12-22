import { test, expect } from '@playwright/test';
import { prepare, snapshot } from './helpers';

test.describe('Politique de confidentialité', () => {
  test('renders the Sanity content like the maquette', async ({ page }) => {
    const errors = await prepare(page);
    await page.goto('/confidentialite');

    await expect(page.getByRole('heading', { level: 1, name: 'Politique de confidentialité' })).toBeVisible();
    await expect(page.getByText('Dernière mise à jour : 1 décembre 2026')).toBeVisible();

    const sections = page.locator('main section');
    await expect(sections).toHaveCount(6);
    await expect(sections.getByRole('heading', { level: 2 })).toHaveText([
      'Renseignements recueillis', 'Utilisation des renseignements', 'Témoins (cookies)',
      'Conservation et sécurité', 'Communication à des tiers', 'Vos droits',
    ]);
    await expect(sections.locator('li')).toHaveCount(18);
    await expect(sections.locator('li').first()).toHaveCSS('list-style-type', 'disc');

    const contact = page.locator('main aside');
    await expect(contact.getByRole('heading')).toHaveText('Responsable de la protection des renseignements personnels');
    await expect(contact.getByRole('link')).toHaveAttribute('href', 'mailto:info@ecolesourphagop.com');

    await expect(page.locator('footer a[href="/confidentialite"]')).toBeVisible();
    await snapshot(page, 'confidentialite-desktop');
    expect(errors).toEqual([]);
  });

  test('cookie notice links to the policy, keeping the locale', async ({ page }) => {
    await prepare(page, { cookieNotice: true });
    await page.goto('/hy/nouveautes');
    const notice = page.getByRole('region', { name: /témoins/ });
    await expect(notice).toBeVisible();
    const link = notice.getByRole('link', { name: 'Politique de confidentialité' });
    await expect(link).toHaveAttribute('href', '/hy/confidentialite');
    await link.click();
    await expect(page).toHaveURL(/\/hy\/confidentialite$/, { timeout: 30_000 }); // dev server compiles on first visit
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Politique de confidentialité');
  });
});
