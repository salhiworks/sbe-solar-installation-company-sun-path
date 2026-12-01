import { expect, test } from '@playwright/test';
import { PAGES } from './site';

// Search engines and visitors without JavaScript get complete pages.
test.use({ javaScriptEnabled: false });

test.describe('without JavaScript', () => {
  for (const path of PAGES) {
    test(`${path} is readable and linked`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).not.toBeEmpty();
      await expect(page.locator('header nav').first().getByRole('link', { name: 'Services' })).toHaveCount(1);
      await expect(page.locator('footer')).toContainText('Privacy and your request');
      // Text, not an empty shell waiting for a script.
      expect((await page.locator('main').innerText()).length).toBeGreaterThan(200);
    });
  }

  test('the request page offers the phone and email instead of a form that cannot work', async ({ page }) => {
    await page.goto('/quote/');
    await expect(page.getByText('The request form needs JavaScript')).toBeVisible();
    await expect(page.getByRole('link', { name: /phone \(0118 496 0614\)/ })).toBeVisible();
    await expect(page.getByText('Loading the form…')).toBeHidden();
  });

  test('a service page carries its description, its price and what is included', async ({ page }) => {
    await page.goto('/services/system-checks/');
    await expect(page.getByRole('heading', { level: 1, name: 'Checks, faults and inverters' })).toBeVisible();
    await expect(page.getByText('From £145')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Included' })).toBeVisible();
    await expect(page.getByText('Inverter replacement')).toBeVisible();
  });

  test('a project page shows every photograph of the project, described', async ({ page }) => {
    await page.goto('/projects/tiled-roof-array/');
    // The project's own photographs: the cover and the gallery (other projects' tiles below are links whose
    // title is the text, so their cover images are decorative by design).
    const photos = page.locator('img.project-cover, .project-cover img, .gallery img');
    await expect(photos.first()).toBeVisible();
    expect(await photos.count()).toBeGreaterThanOrEqual(1);
    for (const alt of await photos.evaluateAll((els) => els.map((e) => e.getAttribute('alt')))) expect(alt, 'every photograph is described').toBeTruthy();
  });

  test('the sun-path dial is eight plain links into the form without JavaScript', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#sun-path .dial-point-link')).toHaveCount(8);
    await expect(page.locator('#sun-path').getByRole('link', { name: /^South-west-facing roof/ })).toHaveAttribute('href', '/quote/?service=solar-panels&facing=sw');
    await expect(page.locator('#sun-path .sunpath-facing-text')).toContainText('most of the day');
  });

  test('the menu opens without JavaScript on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/');
    await page.locator('.nav-narrow summary').click();
    await expect(page.locator('.nav-narrow').getByRole('link', { name: 'Contact' })).toBeVisible();
  });
});
