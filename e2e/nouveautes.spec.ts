import { test, expect } from '@playwright/test';
import { prepare, snapshot } from './helpers';

const cards = (page) => page.locator('main article');

test.describe('Nouveautés (liste)', () => {
  test('matches the maquette: intro, filters, featured card, 6 cards, load more', async ({ page }) => {
    const errors = await prepare(page);
    await page.goto('/nouveautes');

    await expect(page.getByRole('heading', { level: 1, name: 'Nouveautés' })).toBeVisible();
    await expect(page.getByText("La vie à l'école")).toBeVisible();
    await expect(page.getByRole('group', { name: 'Filtrer par catégorie' }).getByRole('button')).toHaveText([
      'Toutes', 'Vie scolaire', 'Événements', 'Sorties', 'Arts et culture', 'Sports', 'Communauté',
    ]);

    // Featured card + first page of 6
    await expect(cards(page)).toHaveCount(7);
    const featured = cards(page).first();
    await expect(featured.getByText('À la une')).toBeVisible();
    await expect(featured.getByText('Événements')).toBeVisible();
    await expect(featured.getByText("Lire l’article")).toBeVisible();
    await expect(cards(page).nth(1).getByText('Galerie')).toBeVisible();
    await expect(cards(page).nth(2).getByText('Vidéo')).toBeVisible();

    await snapshot(page, 'nouveautes-desktop');

    await page.getByRole('button', { name: 'Voir plus d’articles' }).click();
    await expect(cards(page)).toHaveCount(8);
    await expect(page.getByRole('button', { name: 'Voir plus d’articles' })).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test('filters by category and searches without accents', async ({ page }) => {
    await prepare(page);
    await page.goto('/nouveautes');

    await page.getByRole('button', { name: 'Sports' }).click();
    await expect(page.getByRole('button', { name: 'Sports' })).toHaveAttribute('aria-pressed', 'true');
    await expect(cards(page)).toHaveCount(2);

    await page.getByRole('button', { name: 'Toutes' }).click();
    await page.getByRole('searchbox', { name: 'Rechercher un article' }).fill('edition speciale');
    await expect(cards(page)).toHaveCount(1);
    await expect(cards(page).first()).toContainText('Lorem ipsum : édition spéciale');

    await page.getByRole('searchbox').fill('zzz');
    await expect(page.getByText('Aucun article ne correspond à votre recherche.')).toBeVisible();
  });

  test('card opens the article; menu links to the page', async ({ page }) => {
    await prepare(page);
    await page.goto('/nouveautes');
    await cards(page).first().click();
    // The article route renders per request; on the dev server that can take a few seconds.
    await expect(page).toHaveURL(/\/nouveautes\/article-1$/, { timeout: 30_000 });
    await expect(page.locator('nav a[href="/nouveautes"]').first()).toBeVisible();
  });
});
