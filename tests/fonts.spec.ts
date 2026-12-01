import { expect, test, type Page } from '@playwright/test';

// A late web font must not re-wrap the top of the home page: the fallback faces
// (src/styles/index.css, DESIGN.md "Fallback faces") are scaled to the web
// fonts' measured widths. With the fonts blocked, the headline and the
// introduction keep their number of lines.
const lines = (page: Page, selector: string) =>
  page.locator(selector).evaluate((el) => Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight)));

test('a late font does not re-wrap the headline or the introduction', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'fallbacks measured in Chromium (DESIGN.md)');
  test.setTimeout(150_000);
  for (const width of [1440, 768, 390, 320]) {
    const withFonts = await browser.newPage({ viewport: { width, height: 900 } });
    await withFonts.goto('/', { waitUntil: 'load' });
    await withFonts.evaluate(() => document.fonts.ready);
    const noFonts = await browser.newPage({ viewport: { width, height: 900 } });
    await noFonts.route(/\.woff2$/, (r) => r.abort());
    await noFonts.goto('/', { waitUntil: 'load' });
    // The metric-matched fallbacks are @font-face local() sources; a font that only
    // resolves through fontconfig aliasing (Linux CI) does not load them, so check them.
    const local = await noFonts.evaluate(async () => { const f = [...document.fonts].filter((x) => /Fallback/i.test(x.family)); await Promise.all(f.map((x) => x.load().catch(() => null))); return f.length > 0 && f.every((x) => x.status === 'loaded'); });
    test.skip(!local, 'the local fallback fonts are not installed here');
    for (const sel of ['.hero-title', '.hero-intro']) expect(await lines(noFonts, sel), `${sel} at ${width}px`).toBe(await lines(withFonts, sel));
    await withFonts.close();
    await noFonts.close();
  }
});
