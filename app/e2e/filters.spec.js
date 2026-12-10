// Filters, search and sorting on Nätverkskartan.
import { test, expect } from '@playwright/test';
import { navigate, cards, card, openPost } from './helpers.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await navigate(page, 'Nätverkskartan');
});

const filters = (page) => page.getByRole('complementary', { name: 'Filter' });

test('filter by type', async ({ page }) => {
  await filters(page).getByRole('button', { name: 'Event', exact: true }).click();
  await expect(cards(page)).toHaveCount(4);
  for (const name of await cards(page).locator('h3').allTextContents()) {
    await expect(card(page, name).locator('.event-date')).toBeVisible();
  }
});

test('search matches name, description and organisation', async ({ page }) => {
  await filters(page).getByLabel('Sök').fill('läxhjälp');
  await expect(cards(page)).toHaveCount(2);
  await expect(card(page, 'Läxhjälp på biblioteket')).toBeVisible();
  await expect(card(page, 'Föreningen Grannkraft')).toBeVisible();
});

test('filter by district and audience, then reset', async ({ page }) => {
  await filters(page).getByLabel('Stadsdel').selectOption('Lindängen');
  await expect(page.getByText('Visar 3 poster')).toBeVisible();

  await filters(page).getByRole('button', { name: 'Unga' }).click();
  await expect(page.getByText('Inget matchar filtren. Prova att ta bort något filter.')).toBeVisible();

  await filters(page).getByRole('button', { name: 'Rensa alla filter' }).click();
  await expect(page.getByText('Visar 19 poster')).toBeVisible();
});

test('show everything from one organisation', async ({ page }) => {
  const detail = await openPost(page, 'Lindängens utvecklingsgrupp');
  await detail.getByRole('button', { name: 'Visa allt från Lindängens utvecklingsgrupp' }).click();
  await expect(page.getByText('Visar 3 poster')).toBeVisible();

  await page.getByRole('button', { name: 'Visa alla igen' }).click();
  await expect(page.getByText('Visar 19 poster')).toBeVisible();
});

test('sort by event date puts events first, earliest first', async ({ page }) => {
  await page.getByLabel('Sortera').selectOption('date');
  await expect(cards(page).first().locator('h3')).toHaveText('Höstmarknad i Lindängen');
  await expect(cards(page).nth(3).locator('h3')).toHaveText('Öppen föreläsning: ensamhet i staden');
});
