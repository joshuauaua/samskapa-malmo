// The approval flow across roles. PRD: a post is only shown after an admin has
// approved it; the admin approves, sends back or removes, but never edits text.
import { test, expect } from '@playwright/test';
import { viewAs, navigate, card } from './helpers.js';

const NEW_POST = 'Exempelträff i parken';

async function submitPost(page) {
  await viewAs(page, 'Medlem');
  await navigate(page, 'Mina sidor');
  await page.getByRole('button', { name: '+ Lägg till organisation, initiativ eller event' }).click();
  await page.getByLabel('Namn eller titel').fill(NEW_POST);
  await page.getByRole('button', { name: 'Skicka för godkännande' }).click();
  await expect(page.getByRole('status')).toHaveText(
    'Tack! Posten granskas av en administratör innan den syns på nätverkskartan.',
  );
  await expect(page.locator('main .list-row').filter({ hasText: NEW_POST })).toContainText('Väntar på godkännande');
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('a new post is hidden until the admin approves it', async ({ page }) => {
  await submitPost(page);

  await navigate(page, 'Nätverkskartan');
  await expect(card(page, NEW_POST)).toHaveCount(0);

  await viewAs(page, 'Administratör');
  await navigate(page, 'Godkänna poster (2)');
  const row = page.locator('main .list-row').filter({ hasText: NEW_POST });
  // The admin has no way to edit the member's text.
  await expect(row.getByRole('textbox')).toHaveCount(0);
  await expect(row.getByRole('button', { name: /Redigera/ })).toHaveCount(0);
  await row.getByRole('button', { name: 'Godkänn' }).click();
  await expect(row).toContainText('Publicerad');
  await expect(page.getByRole('navigation', { name: 'Meny' }).getByRole('button', { name: 'Godkänna poster (1)' })).toBeVisible();

  await viewAs(page, 'Besökare');
  await navigate(page, 'Nätverkskartan');
  await expect(card(page, NEW_POST)).toBeVisible();
});

test('the admin sends a post back with a comment', async ({ page }) => {
  await submitPost(page);

  await viewAs(page, 'Administratör');
  const row = page.locator('main .list-row').filter({ hasText: NEW_POST });
  await row.getByRole('button', { name: 'Skicka tillbaka' }).click();
  await row.getByLabel('Kommentar till medlemmen').fill('Lägg till en tid');
  await row.getByRole('button', { name: 'Skicka tillbaka med kommentar' }).click();
  await expect(row).toContainText('Skickad tillbaka: Lägg till en tid');

  await viewAs(page, 'Medlem');
  await navigate(page, 'Mina sidor');
  await expect(page.locator('main .list-row').filter({ hasText: NEW_POST })).toContainText(
    'Skickad tillbaka: Lägg till en tid',
  );
});

test('editing a published post sends it back for approval', async ({ page }) => {
  await viewAs(page, 'Medlem');
  await navigate(page, 'Mina sidor');
  const row = page.locator('main .list-row').filter({ hasText: 'Läxhjälp på biblioteket' });
  await row.getByRole('button', { name: 'Redigera' }).click();
  await page.getByRole('button', { name: 'Skicka för godkännande' }).click();
  await expect(row).toContainText('Väntar på godkännande');

  await navigate(page, 'Nätverkskartan');
  await expect(card(page, 'Läxhjälp på biblioteket')).toHaveCount(0);
});

test('the admin removes a post', async ({ page }) => {
  await viewAs(page, 'Administratör');
  await navigate(page, /Godkänna poster/);
  const row = page.locator('main .list-row').filter({ hasText: 'Odlingslotter för alla' });
  await row.getByRole('button', { name: 'Ta bort' }).click();
  await expect(row).toHaveCount(0);

  await navigate(page, 'Nätverkskartan');
  await expect(card(page, 'Odlingslotter för alla')).toHaveCount(0);
});
