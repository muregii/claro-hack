import { describe, expect, it } from 'vitest';
import { CASES, LANGS, getCase, medicalStrings, type Localized } from './index';

function localizedValues(value: unknown, path = ''): [string, Localized][] {
  if (value && typeof value === 'object') {
    const keys = Object.keys(value);
    if (keys.length === 2 && keys.includes('en') && keys.includes('es')) return [[path, value as Localized]];
    return Object.entries(value).flatMap(([k, v]) => localizedValues(v, `${path}.${k}`));
  }
  return [];
}

describe('sample discharge cases', () => {
  it('has exactly two fictional cases', () => {
    expect(CASES).toHaveLength(2);
    for (const c of CASES) expect(c.fictional).toBe(true);
  });

  it.each(CASES.map((c) => [c.id, c] as const))('%s: every care-team string exists in EN and ES', (_id, c) => {
    const values = localizedValues(c);
    expect(values.length).toBeGreaterThan(20);
    for (const [path, l] of values) {
      for (const lang of LANGS) expect(l[lang]?.trim(), `${path}.${lang}`).toBeTruthy();
    }
  });

  it.each(CASES.map((c) => [c.id, c] as const))('%s: 3–5 teach-back questions with valid answers', (_id, c) => {
    expect(c.teachBack.length).toBeGreaterThanOrEqual(3);
    expect(c.teachBack.length).toBeLessThanOrEqual(5);
    for (const q of c.teachBack) {
      expect(q.options.map((o) => o.id)).toContain(q.correctOptionId);
      expect(new Set(q.options.map((o) => o.id)).size).toBe(q.options.length);
    }
  });

  it.each(CASES.map((c) => [c.id, c] as const))(
    '%s: each teach-back source sentence is quoted verbatim from the care-team summary',
    (_id, c) => {
      for (const lang of LANGS) {
        const items = c.summary.flatMap((s) => s.items.map((i) => i[lang]));
        for (const q of c.teachBack) expect(items).toContain(q.source[lang]);
      }
    },
  );

  it.each(CASES.map((c) => [c.id, c] as const))('%s: medications and follow-ups have calendar data', (_id, c) => {
    expect(c.medications.length).toBeGreaterThan(0);
    expect(c.followUps.length).toBeGreaterThan(0);
    for (const m of c.medications) {
      expect(m.calendar.events.length).toBeGreaterThan(0);
      for (const e of m.calendar.events) expect(e.startLocal).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/);
    }
    for (const f of c.followUps) expect(f.calendar.startUtc).toMatch(/Z$/);
  });

  it('looks up cases by id', () => {
    expect(getCase('pneumonia-sample')?.id).toBe('pneumonia-sample');
    expect(getCase('nope')).toBeUndefined();
    expect(getCase(undefined)).toBeUndefined();
  });

  it('collects medical strings per language', () => {
    const en = medicalStrings(CASES[0]!, 'en');
    expect(en.has('Amoxicillin')).toBe(true);
    expect(en.has('Amoxicilina')).toBe(false);
  });
});
