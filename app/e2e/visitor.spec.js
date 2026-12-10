// What a visitor (not logged in) sees. PRD: contact details, the member list
// and connections are members only.
import { test, expect } from '@playwright/test';
import { viewAs, navigate, cards, card, openPost } from './helpers.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('start page loads with the menu for visitors', async ({ page }) => {
  await expect(page.locator('.logo')).toHaveText('Samskapa Malmö');
  const menu = page.getByRole('navigation', { name: 'Meny' });
  await expect(menu.getByRole('button', { name: 'Nätverkskartan' })).toBeVisible();
  await expect(menu.getByRole('button', { name: 'Gå med eller logga in' })).toBeVisible();
  await expect(menu.getByRole('button', { name: 'Medlemmar' })).toHaveCount(0);
  await expect(menu.getByRole('button', { name: 'Mina sidor' })).toHaveCount(0);
  await expect(menu.getByRole('button', { name: /Godkänna poster/ })).toHaveCount(0);
});

test('Nätverkskartan shows only approved posts and hides old events', async ({ page }) => {
  await navigate(page, 'Nätverkskartan');
  await expect(page.getByText('Visar 19 poster')).toBeVisible();
  await expect(cards(page)).toHaveCount(19);

  // Waiting for approval: not shown.
  await expect(card(page, 'Grannfest på torget')).toHaveCount(0);
  // Event more than two weeks ago (HIDE_DAYS): not shown.
  await expect(card(page, 'Städdag på gården')).toHaveCount(0);
  // Event less than two weeks ago: shown and marked as past.
  await expect(card(page, 'Höstmarknad i Lindängen').getByText('Har varit')).toBeVisible();
  // Future event: shown, not marked as past.
  await expect(card(page, 'Öppen föreläsning: ensamhet i staden').getByText('Har varit')).toHaveCount(0);
});

test('an open post hides contact person and collaborations from visitors', async ({ page }) => {
  await navigate(page, 'Nätverkskartan');
  const detail = await openPost(page, 'Föreningen Grannkraft');

  await expect(detail.getByText('Kontaktperson och samarbeten syns för nätverkets medlemmar.')).toBeVisible();
  await expect(detail.getByText('Exempel Exempelsson')).toHaveCount(0);
  await expect(detail.getByText('info@exempel.se')).toHaveCount(0);
  await expect(detail.getByRole('button', { name: 'Visa samarbeten' })).toHaveCount(0);

  await detail.getByRole('button', { name: 'Gå med eller logga in' }).click();
  await expect(page.getByRole('heading', { name: 'Gå med i Samskapa Malmö' })).toBeVisible();
});

test('switching to visitor leaves members-only pages', async ({ page }) => {
  await viewAs(page, 'Medlem');
  await navigate(page, 'Medlemmar');
  await expect(page.getByRole('heading', { name: 'Medlemmar' })).toBeVisible();

  await viewAs(page, 'Besökare');
  await expect(page.getByRole('heading', { name: 'Medlemmar' })).toHaveCount(0);
  await expect(page.getByText('amira@exempel.se')).toHaveCount(0);
  await expect(page.getByRole('region', { name: 'Resultat' })).toBeVisible();
});

test('privacy page is reachable from the footer', async ({ page }) => {
  await page.locator('footer').getByRole('button').first().click();
  await expect(page.locator('main h1')).toBeVisible();
});
