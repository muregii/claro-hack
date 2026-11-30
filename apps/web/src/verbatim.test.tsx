/**
 * Clinical boundary test: every medical string the app renders must exist verbatim in
 * the sample data for the active language. Medical content is marked with
 * `data-medical`; each marked element must contain only text, and that text must be a
 * member of the case's care-team string set.
 */
import { CASES, LANGS, medicalStrings, type DischargeCase, type Lang } from '@claro/shared';
import { describe, expect, it } from 'vitest';
import { renderAt } from './test/render';

function seed(c: DischargeCase, lang: Lang, answers: 'none' | 'wrong' | 'right') {
  localStorage.setItem('claro.lang', JSON.stringify(lang));
  if (answers === 'none') return;
  const picks = Object.fromEntries(
    c.teachBack.map((q) => [
      q.id,
      answers === 'right' ? q.correctOptionId : q.options.find((o) => o.id !== q.correctOptionId)!.id,
    ]),
  );
  localStorage.setItem('claro.progress', JSON.stringify({ [c.id]: { answers: picks, done: {} } }));
}

function assertVerbatim(container: HTMLElement, allowed: Set<string>) {
  const nodes = [...container.querySelectorAll<HTMLElement>('[data-medical]')];
  expect(nodes.length).toBeGreaterThan(0);
  for (const n of nodes) {
    expect(n.children, 'medical elements contain text only').toHaveLength(0);
    expect(allowed, `not in sample data: "${n.textContent}"`).toContain(n.textContent);
  }
  return nodes.map((n) => n.textContent);
}

const combos = CASES.flatMap((c) => LANGS.map((lang) => [c.id, lang, c] as const));

describe.each(combos)('%s (%s): rendered medical text is verbatim from sample data', (_id, lang, c) => {
  const allowed = medicalStrings(c, lang);
  const base = `/p/${c.id}`;
  const pages: [string, 'none' | 'wrong' | 'right'][] = [
    [base, 'none'],
    [`${base}/summary`, 'none'],
    ...c.teachBack.flatMap((_q, i) => [
      [`${base}/check/${i + 1}`, 'none'] as [string, 'none'],
      [`${base}/check/${i + 1}`, 'wrong'] as [string, 'wrong'],
      [`${base}/check/${i + 1}`, 'right'] as [string, 'right'],
    ]),
    [`${base}/check/results`, 'wrong'],
    [`${base}/check/results`, 'right'],
    [`${base}/reminders`, 'none'],
  ];

  it.each(pages)('%s with %s answers', (path, answers) => {
    seed(c, lang, answers);
    const { container } = renderAt(path);
    assertVerbatim(container, allowed);
  });

  it('summary renders every care-team summary string', () => {
    seed(c, lang, 'none');
    const { container } = renderAt(`${base}/summary`);
    const rendered = assertVerbatim(container, allowed);
    for (const s of c.summary) {
      expect(rendered).toContain(s.heading[lang]);
      for (const i of s.items) expect(rendered).toContain(i[lang]);
    }
  });

  it('wrong-answer feedback renders the source sentence verbatim', () => {
    seed(c, lang, 'wrong');
    const { container } = renderAt(`${base}/check/1`);
    expect(assertVerbatim(container, allowed)).toContain(c.teachBack[0]!.source[lang]);
  });
});

it('the clinic view renders only verbatim English care-team strings', () => {
  const c = CASES[0]!;
  const q = c.teachBack[0]!;
  localStorage.setItem(
    'claro.flags',
    JSON.stringify([
      { id: '1', kind: 'teach-back', caseId: c.id, questionId: q.id, chosenOptionId: 'a', lang: 'es', createdAt: '2026-11-30T15:00:00Z' },
    ]),
  );
  const { container } = renderAt('/clinic');
  const allowed = new Set(CASES.flatMap((x) => [...medicalStrings(x, 'en')]));
  assertVerbatim(container, allowed);
});
