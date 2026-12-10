// A logged-in member: sees contacts and collaborations, member list, own posts.
import { test, expect } from '@playwright/test';
import { viewAs, navigate, openPost } from './helpers.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await viewAs(page, 'Medlem');
});

test('an open post shows the contact person and collaborations', async ({ page }) => {
  await navigate(page, 'Nätverkskartan');
  const detail = await openPost(page, 'Föreningen Grannkraft');
  await expect(detail.getByText('info@exempel.se')).toBeVisible();
  await expect(detail.getByText('Kontaktperson och samarbeten syns för nätverkets medlemmar.')).toHaveCount(0);

  await detail.getByRole('button', { name: 'Visa samarbeten' }).click();
  const chips = detail.locator('.connections .chip');
  await expect(chips).toHaveCount(4);
  await chips.filter({ hasText: 'Mötesplats Hyllie' }).click();
  await expect(page.locator('article.post-detail').getByRole('heading', { name: 'Mötesplats Hyllie' })).toBeVisible();
});

test('events have no collaborations button', async ({ page }) => {
  await navigate(page, 'Nätverkskartan');
  const detail = await openPost(page, 'Höstmarknad i Lindängen');
  await expect(detail.getByRole('button', { name: 'Visa samarbeten' })).toHaveCount(0);
});

test('member list is shown and collaboration can be requested', async ({ page }) => {
  await navigate(page, 'Medlemmar');
  await expect(page.getByText('amira@exempel.se')).toBeVisible();
  const row = page.locator('.list-row').filter({ hasText: 'Amira Exempel' });
  await row.getByRole('button', { name: 'Vi samarbetar' }).click();
  await expect(row.getByRole('button', { name: 'Förfrågan skickad' })).toBeVisible();
});

test('Mina sidor lists only my posts with their status', async ({ page }) => {
  await navigate(page, 'Mina sidor');
  const rows = page.locator('main .list-row');
  await expect(rows).toHaveCount(4);
  await expect(rows.filter({ hasText: 'Grannfest på torget' })).toContainText('Väntar på godkännande');
  await expect(rows.filter({ hasText: 'Städdag på gården' })).toContainText('Dold på nätverkskartan, eventet har varit');
  await expect(rows.filter({ hasText: 'Läxhjälp på biblioteket' })).toContainText('Publicerad');
  await expect(rows.filter({ hasText: 'Mötesplats Hyllie' })).toHaveCount(0);
});

test('delete a post asks for confirmation', async ({ page }) => {
  await navigate(page, 'Mina sidor');
  const row = page.locator('main .list-row').filter({ hasText: 'Läxhjälp på biblioteket' });
  await row.getByRole('button', { name: 'Ta bort' }).click();
  await row.getByRole('button', { name: 'Avbryt' }).click();
  await expect(row).toBeVisible();

  await row.getByRole('button', { name: 'Ta bort' }).click();
  await row.getByRole('button', { name: 'Ja, ta bort' }).click();
  await expect(page.getByRole('status')).toHaveText('Posten är borttagen.');
  await expect(row).toHaveCount(0);
});
