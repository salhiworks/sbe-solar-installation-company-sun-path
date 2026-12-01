import { expect, test } from '@playwright/test';
import { sideways } from './site';

// The sun-path dial (Noonmark's signature): eight directions round a plan of
// the sky; each tells, in words, when the sun is in front of a roof slope
// facing that way, and starts the request form with the direction answered.
// It never states an output, a saving or a payback.
test('the dial: eight directions, south by default, and a choice changes the words, the drawing and the link', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const dial = page.locator('#sun-path');
  await expect(dial.getByRole('heading', { level: 2, name: 'Which way does your roof face?' })).toBeVisible();
  const radios = dial.getByRole('radio');
  await expect(radios).toHaveCount(8);
  await expect(dial.getByRole('radio', { name: 'South', exact: true })).toBeChecked();
  await expect(dial.locator('.sunpath-facing-label')).toHaveText('South-facing roof');
  const litSouth = await dial.locator('.dial-hour--lit').count();
  await dial.getByRole('radio', { name: 'East', exact: true }).check();
  await expect(dial.locator('.sunpath-facing-label')).toHaveText('East-facing roof');
  await expect(dial.locator('.sunpath-facing-text')).toContainText('Morning sun');
  await expect(dial.getByRole('link', { name: /Start a quote for a east-facing roof/ })).toHaveAttribute('href', '/quote/?service=solar-panels&facing=e');
  await dial.getByRole('radio', { name: 'North', exact: true }).check();
  const litNorth = await dial.locator('.dial-hour--lit').count();
  expect(litNorth).toBeLessThan(litSouth);
  await expect(dial.locator('.sunpath-facing-text')).toContainText('a survey will say');
});

test('the dial works with the keyboard (arrow keys move round the compass)', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const south = page.locator('#sun-path').getByRole('radio', { name: 'South', exact: true });
  await south.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#sun-path .sunpath-facing-label')).toHaveText('South-west-facing roof');
});

test('the dial claims no figures', async ({ page }) => {
  await page.goto('/');
  const text = await page.locator('#sun-path').innerText();
  expect(text).not.toMatch(/kwh|kwp|\d+\s*%|£|saving|payback|efficien|output of/i);
  expect(await page.locator('main').innerText()).not.toMatch(/24\s*\/\s*7|24 hours|emergency call-?out|guarantee|certified installer|accredited|MCS|years of experience|payback period|save up to|cut your bills/i);
});

test('the dial fits a phone: every direction in reach, nothing sideways', async ({ page }) => {
  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    expect(await sideways(page)).toBeLessThanOrEqual(0);
    const boxes = [];
    for (const point of await page.locator('.dial-point').all()) {
      const box = (await point.boundingBox())!;
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
      boxes.push(box);
    }
    // No two directions overlap.
    for (let i = 0; i < boxes.length; i++)
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i]!, b = boxes[j]!;
        expect(a.x + a.width <= b.x || b.x + b.width <= a.x || a.y + a.height <= b.y || b.y + b.height <= a.y).toBe(true);
      }
  }
});

test('the safety notice is on the home, request and contact pages, with 999 and 105', async ({ page }) => {
  for (const path of ['/', '/quote/', '/contact/']) {
    await page.goto(path);
    const notice = page.locator('aside.safety');
    await expect(notice).toBeVisible();
    await expect(notice).toContainText('Not an emergency line');
    await expect(notice).toContainText('999');
    await expect(notice).toContainText('105');
  }
  for (const path of ['/', '/services/', '/quote/', '/about/', '/services/solar-panels/']) {
    await page.goto(path);
    expect(await page.locator('main').innerText(), path).not.toMatch(/24\s*\/\s*7|24 hours|emergency call-?out|guarantee|certified installer|accredited|years of experience|save up to|payback period of/i);
  }
});
