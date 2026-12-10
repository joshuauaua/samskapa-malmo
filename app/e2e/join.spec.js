// Sign-up: e-mail → personal link → account and terms → first post.
import { test, expect } from '@playwright/test';
import { navigate } from './helpers.js';

test('sign up requires both checkboxes, then opens the form for the first post', async ({ page }) => {
  await page.goto('/');
  await navigate(page, 'Gå med eller logga in');

  await page.getByLabel('E-post').fill('ny@exempel.se');
  await page.getByRole('button', { name: 'Skicka länk' }).click();
  await expect(page.locator('.mail-head')).toContainText('ny@exempel.se');
  await page.getByRole('button', { name: 'Öppna min personliga länk' }).click();

  await expect(page.getByLabel('E-post')).toHaveValue('ny@exempel.se');
  await page.getByLabel('Namn').fill('Exempel Exempelsson');

  const create = page.getByRole('button', { name: 'Skapa konto och gå med' });
  await create.click();
  await expect(page.getByRole('alert')).toHaveText('Kryssa i båda rutorna för att gå vidare.');

  await page.getByLabel('Jag godkänner villkoren för medlemmar.').check();
  await create.click();
  await expect(page.getByRole('alert')).toBeVisible();

  await page.getByLabel('Jag har läst hur mina personuppgifter hanteras och säger ja till det.').check();
  await create.click();
  await expect(page.getByRole('status')).toHaveText('Välkommen! Du är nu medlem i Samskapa Malmö.');

  await page.getByRole('button', { name: /Ett event/ }).click();
  await expect(page.getByRole('heading', { name: 'Mina sidor' })).toBeVisible();
  await expect(page.getByLabel('Typ', { exact: true })).toHaveValue('Event');
  await expect(page.getByLabel('Start')).toBeVisible();
});

test('the sign-up can be skipped after the account is created', async ({ page }) => {
  await page.goto('/');
  await navigate(page, 'Gå med eller logga in');
  await page.getByRole('button', { name: 'Skicka länk' }).click();
  await page.getByRole('button', { name: 'Öppna min personliga länk' }).click();
  await page.getByLabel('Jag godkänner villkoren för medlemmar.').check();
  await page.getByLabel('Jag har läst hur mina personuppgifter hanteras och säger ja till det.').check();
  await page.getByRole('button', { name: 'Skapa konto och gå med' }).click();
  await page.getByRole('button', { name: 'Hoppa över, jag gör det senare' }).click();

  await expect(page.getByRole('navigation', { name: 'Meny' }).getByRole('button', { name: 'Mina sidor' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Resultat' })).toBeVisible();
});
