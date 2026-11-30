import { CASES, LANGS } from '@claro/shared';
import { expect, test } from '@playwright/test';
import { expectNoHorizontalScroll } from './helpers';

/**
 * Reflow at 320 CSS px (the 400%-zoom equivalent of a 1280 px window), in Large text,
 * plus a 200% browser text-size approximation (root font size doubled).
 */
for (const lang of LANGS) {
  for (const rootFont of ['100%', '200%']) {
    test(`320px reflow · ${lang} · large text · root font ${rootFont}`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      for (const c of CASES) {
        const answers = Object.fromEntries(c.teachBack.map((q) => [q.id, q.options.find((o) => o.id !== q.correctOptionId)!.id]));
        await page.goto('/');
        await page.evaluate(
          ([l, id, a]) => {
            localStorage.setItem('claro.lang', JSON.stringify(l));
            localStorage.setItem('claro.textSize', JSON.stringify('large'));
            localStorage.setItem('claro.progress', JSON.stringify({ [id as string]: { answers: a, done: {} } }));
          },
          [lang, c.id, answers] as const,
        );
        const paths = ['', '/summary', '/check/1', '/check/results', '/reminders'];
        for (const p of paths) {
          await page.goto(`/p/${c.id}${p}`);
          await page.evaluate((f) => (document.documentElement.style.fontSize = f), rootFont);
          await expect(page.locator('h1')).toBeVisible();
          await expectNoHorizontalScroll(page, `${c.id}${p}`);
        }
      }
    });
  }
}

test('unknown case link shows an unavailable state', async ({ page }) => {
  await page.goto('/p/does-not-exist');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('These instructions aren’t available');
});
