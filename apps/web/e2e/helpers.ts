import AxeBuilder from '@axe-core/playwright';
import { medicalStrings, type DischargeCase, type Lang } from '@claro/shared';
import { expect, type Page } from '@playwright/test';

export const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

export async function expectNoAxeViolations(page: Page, label: string) {
  const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  const summary = results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(' ')).join(', ')})`);
  expect(summary, `axe violations on ${label}`).toEqual([]);
}

export async function expectVerbatimMedicalText(page: Page, c: DischargeCase, lang: Lang) {
  const allowed = medicalStrings(c, lang);
  const texts = await page.locator('[data-medical]').evaluateAll((els) =>
    els.map((el) => ({ text: el.textContent ?? '', children: el.children.length })),
  );
  expect(texts.length).toBeGreaterThan(0);
  for (const { text, children } of texts) {
    expect(children).toBe(0);
    expect(allowed.has(text), `not verbatim in sample data: "${text}"`).toBe(true);
  }
}

export async function expectNoHorizontalScroll(page: Page, label: string) {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth, `horizontal scroll on ${label}`).toBeLessThanOrEqual(clientWidth);
}

/** Every patient screen gets: axe, verbatim medical text, and no horizontal scroll. */
export async function checkPatientScreen(page: Page, c: DischargeCase, lang: Lang, label: string) {
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('lang', lang);
  await expectNoHorizontalScroll(page, label);
  await expectVerbatimMedicalText(page, c, lang);
  await expectNoAxeViolations(page, label);
}
