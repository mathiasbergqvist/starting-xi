import { expect, test } from '@playwright/test';

test('should send public clues without answer records to the initial page', async ({ page }) => {
  await page.goto('/');
  const initialPage = await page.content();
  expect(initialPage).toContain('13 targets to name');
  expect(initialPage).not.toContain('Senne Lammens');
  expect(initialPage).not.toContain('Mauricio Pochettino');
  expect(initialPage).not.toContain('Old Trafford');
});

test('plays through three mistakes, shows the result, and restarts', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Play this team' }).click();

  const striker = page.getByRole('button', { name: /Striker, number 30/ });
  await striker.click();
  await page.getByLabel('Who is this player?').fill('Sesko');
  await page.getByRole('button', { name: 'Submit guess' }).click();
  await expect(page.getByText('1', { exact: true }).first()).toBeVisible();
  await expect(page.getByRole('button', { name: /Benjamin Šeško, correct/ })).toBeVisible();

  await page.getByRole('button', { name: 'Manager, not answered' }).click();
  await page.getByLabel('Who is Manchester United’s current head coach?').fill('Pochettino');
  await page.getByRole('button', { name: 'Submit guess' }).click();
  await expect(
    page.getByRole('button', { name: /Manager, Mauricio Pochettino, correct/ }),
  ).toBeVisible();

  await page.getByRole('button', { name: 'Home stadium, not answered' }).click();
  await page.getByLabel('What is Manchester United’s home stadium?').fill('Old Trafford');
  await page.getByRole('button', { name: 'Submit guess' }).click();
  await expect(
    page.getByRole('button', { name: /Home stadium, Old Trafford, correct/ }),
  ).toBeVisible();

  for (const [role, number] of [
    ['Left winger', 10],
    ['Attacking midfielder', 8],
    ['Right winger', 19],
  ] as const) {
    await page.getByRole('button', { name: `${role}, number ${number}` }).click();
    await page.getByLabel('Who is this player?').fill('Definitely wrong');
    await page.getByRole('button', { name: 'Submit guess' }).click();
  }

  await expect(page.getByRole('heading', { name: 'There’s always next match.' })).toBeVisible();
  await expect(page.getByText('3', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('7', { exact: true }).first()).toBeVisible();
  await expect(page.getByRole('button', { name: 'Play again' })).toBeVisible();
  await page.getByRole('button', { name: 'Play again' }).click();

  await expect(page.getByText('0 of 13 targets resolved')).toBeVisible();
  await expect(page.getByLabel('3 mistakes remaining')).toBeVisible();
  await expect(
    page.getByRole('button', { name: /Striker, number 30, Slovenia, not guessed/ }),
  ).toBeVisible();
});

test('selecting a shirt on mobile brings the answer form into view', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Mobile layout check runs in the mobile Chromium project.');
  await page.goto('/');
  await page.getByRole('button', { name: 'Play this team' }).click();
  await page.getByRole('button', { name: /Goalkeeper, number 1/ }).click();

  const answerPanel = page.locator('#answer-panel');
  await expect(answerPanel).toBeInViewport();
  await expect(page.getByLabel('Who is this player?')).toBeFocused();
});
