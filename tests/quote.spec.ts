import { expect, test, type Page } from '@playwright/test';
import { collectErrors } from './site';

async function openForm(page: Page, query = '') {
  await page.goto('/quote/' + query, { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { level: 2, name: /The work/ })).toBeVisible();
}
const next = (page: Page) => page.getByRole('button', { name: 'Continue' }).click();
const group = (page: Page, name: string | RegExp) => page.getByRole('group', { name });

test('from the work to a receipt: five steps, a review, and a receipt that says it is a demo', async ({ page }) => {
  const errors = collectErrors(page);
  await openForm(page);
  await expect(page.getByRole('listitem').filter({ hasText: 'The work' }).first()).toHaveAttribute('aria-current', 'step');
  await page.getByRole('radio', { name: /Rooftop solar panels/ }).check();
  await next(page);

  await expect(page.getByRole('heading', { level: 2, name: /The details/ })).toBeFocused();
  await expect(page.locator('.work-ticket')).toContainText('Rooftop solar panels');
  await group(page, /Which way does the roof/).getByRole('radio', { name: 'South-west' }).check();
  await group(page, 'What is the roof covered with?').getByRole('radio', { name: 'Slate' }).check();
  await group(page, 'What could shade that roof during the day?').getByRole('checkbox', { name: 'A chimney, dormer or vent' }).check();
  await group(page, 'What kind of property?').getByRole('radio', { name: 'Terraced house' }).check();
  await group(page, 'Is the property yours to decide about?').getByRole('radio', { name: 'I own it (freehold)' }).check();
  await group(page, 'Is the building listed, or in a conservation area?').getByRole('radio', { name: 'It is in a conservation area' }).check();
  await group(page, /Roughly how much electricity/).getByRole('radio', { name: 'I don’t know' }).check();
  await group(page, 'Are you interested in a home battery too?').getByRole('radio', { name: /Maybe/ }).check();
  await next(page);

  await expect(page.getByRole('heading', { level: 2, name: /Where/ })).toBeFocused();
  await page.getByLabel('Area or neighbourhood').fill('Caversham');
  await page.getByLabel(/Postcode/).fill('RG4 5AA');
  await page.getByLabel(/Anything else we should know/).fill('Two chimneys on the back slope.');
  await next(page);

  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@noonmark-visitor.example');
  await page.getByRole('radio', { name: 'Email' }).check();
  await next(page);

  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  const review = page.locator('.review');
  await expect(review).toContainText('Rooftop solar panels');
  await expect(review).toContainText('South-west');
  await expect(review).toContainText('It is in a conservation area');
  await expect(review).toContainText('Caversham, RG4 5AA');
  await expect(page.getByText('This asks for a quotation — it is not a booking.')).toBeVisible();
  await page.getByRole('button', { name: 'Send request' }).click();

  const receipt = page.locator('.receipt');
  await expect(receipt).toBeFocused();
  await expect(receipt).toContainText('Demo request recorded');
  await expect(receipt).toContainText('Demo request — it was not sent to anyone.');
  await expect(receipt.locator('.receipt-reference')).not.toBeEmpty();
  await expect(receipt).toContainText('Nothing is booked unless you accept the quotation.');
  await page.getByRole('button', { name: 'Start another request' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The work/ })).toBeVisible();
  expect(errors).toEqual([]);
});

test('a fault that looks dangerous: the form says it is not an emergency line and gives 999 and 105', async ({ page }) => {
  await openForm(page, '?service=system-checks');
  await next(page);
  await expect(page.locator('.notice--urgent')).toHaveCount(0);
  const danger = group(page, /burning, sparking/);
  await danger.getByRole('radio', { name: 'Yes' }).check();
  const urgent = page.locator('.notice--urgent');
  await expect(urgent).toBeVisible();
  await expect(urgent).toContainText('not an emergency line');
  await expect(urgent).toContainText('999');
  await expect(urgent).toContainText('105');
  await expect(urgent.getByRole('link', { name: 'Call 0118 496 0614' })).toBeVisible();
  await danger.getByRole('radio', { name: 'No' }).check();
  await expect(urgent).toHaveCount(0);
});

test('the form asks for no uploads, bills or account numbers', async ({ page }) => {
  await openForm(page, '?service=solar-panels');
  await next(page);
  await expect(page.locator('input[type=file]')).toHaveCount(0);
  await expect(page.locator('.photos-note')).toContainText('No photos, bills or account numbers needed');
  const text = await page.locator('form').innerText();
  expect(text).not.toMatch(/MPAN|account number:|sort code|door code|when (the home|you) (is|are) (empty|away)|alarm/i);
});

test('the sun-path dial hands its direction to the form', async ({ page }) => {
  await openForm(page, '?service=solar-panels&facing=se');
  await expect(page.getByRole('radio', { name: /Rooftop solar panels/ })).toBeChecked();
  await next(page);
  await expect(page.locator('.work-ticket')).toContainText('From the sun-path dial South-east-facing roof');
  await expect(group(page, /Which way does the roof/).getByRole('radio', { name: 'South-east' })).toBeChecked();
});

test('a step cannot be skipped: the problems are listed, linked and the first one focused', async ({ page }) => {
  await openForm(page);
  await next(page);
  await expect(page.getByRole('alert')).toContainText('Choose a service.');
  await expect(page.getByRole('radio', { name: /Rooftop solar panels/ })).toBeFocused();
  await page.getByRole('radio', { name: /Rooftop solar panels/ }).check();
  await next(page);
  await next(page);
  await expect(page.getByRole('alert')).toContainText('Choose an option.');
  await expect(group(page, 'What is the roof covered with?')).toHaveAttribute('aria-describedby', /error/);
});

test('contact details: an email or a phone is needed, and a chosen reply method needs its detail', async ({ page }) => {
  await openForm(page, '?service=bird-protection');
  await expect(page.getByRole('radio', { name: /Bird protection and cleaning/ })).toBeChecked();
  await next(page);
  await page.getByRole('checkbox', { name: 'Birds nesting or roosting under the panels' }).check();
  await group(page, 'How many storeys up are the panels?').getByRole('radio', { name: 'Two storeys' }).check();
  await group(page, 'What kind of property?').getByRole('radio', { name: 'Bungalow' }).check();
  await next(page);
  await page.getByLabel('Area or neighbourhood').fill('Woodley');
  await next(page);
  await page.getByLabel('Your name').fill('Sam Example');
  await next(page);
  await expect(page.getByRole('alert')).toContainText('Enter an email address or a phone number.');
  await page.getByRole('radio', { name: 'Phone call' }).check();
  await page.getByRole('textbox', { name: /^Email/ }).fill('sam@noonmark-visitor.example');
  await next(page);
  await expect(page.getByRole('alert')).toContainText('Add your phone number, or choose another way to contact you.');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('0118 496 0999');
  await next(page);
  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  await page.getByRole('button', { name: /Change\s*the work/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The work/ })).toBeFocused();
});

test('while the business pauses requests, the form gives way to the phone and email', async ({ page }) => {
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/settings/inquiries');
  const toggle = page.getByRole('switch', { name: 'Take requests online' });
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await page.locator('form').filter({ has: toggle }).getByRole('button', { name: /^Save/ }).click();
  await expect(page.getByRole('status').or(page.getByRole('alert')).filter({ hasText: /saved/i }).first()).toBeVisible();
  await page.goto('/quote/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { name: 'Online requests are paused' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.locator('.quote-main').getByRole('link', { name: '0118 496 0614' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue' })).toHaveCount(0);
});
