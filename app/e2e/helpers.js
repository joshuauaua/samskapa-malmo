import { expect } from '@playwright/test';

/** Pick who is looking at the site with the prototype bar: 'Besökare', 'Medlem' or 'Administratör'. */
export async function viewAs(page, label) {
  await page.getByRole('group', { name: 'Visa sidan som' }).getByRole('button', { name: label }).click();
}

/** Click a tab in the main menu. */
export async function navigate(page, label) {
  await page.getByRole('navigation', { name: 'Meny' }).getByRole('button', { name: label }).click();
}

/** The cards on Nätverkskartan. */
export const cards = (page) => page.getByRole('region', { name: 'Resultat' }).locator('.card-grid article');

export const card = (page, name) => cards(page).filter({ has: page.getByRole('heading', { name, exact: true }) });

/** Open a post on Nätverkskartan and return the detail panel. */
export async function openPost(page, name) {
  await card(page, name).getByRole('button', { name: 'Visa mer' }).click();
  const detail = page.locator('article.post-detail');
  await expect(detail.getByRole('heading', { name, exact: true })).toBeVisible();
  return detail;
}
