import { CASES } from './cases';
import type { DischargeCase, Lang } from './types';

export * from './types';
export { CASES, pneumoniaCase, ankleCase } from './cases';

export function getCase(id: string | undefined): DischargeCase | undefined {
  return CASES.find((c) => c.id === id);
}

/**
 * Every care-team string in a case for one language. The verbatim-content tests use
 * this as the allow-list: any rendered medical string must be a member.
 */
export function medicalStrings(c: DischargeCase, lang: Lang): Set<string> {
  const out = new Set<string>();
  const add = (l: Record<Lang, string>) => out.add(l[lang]);
  add(c.clinicName);
  add(c.title);
  add(c.reviewedOn);
  for (const s of c.summary) {
    add(s.heading);
    s.items.forEach(add);
  }
  for (const q of c.teachBack) {
    add(q.prompt);
    add(q.source);
    q.options.forEach((o) => add(o.text));
  }
  for (const m of c.medications) {
    add(m.name);
    add(m.dose);
    add(m.schedule);
  }
  for (const f of c.followUps) {
    add(f.what);
    add(f.when);
  }
  return out;
}

/** Union of medical strings across all cases and languages. */
export function allMedicalStrings(): Set<string> {
  const out = new Set<string>();
  for (const c of CASES) for (const l of ['en', 'es'] as const) medicalStrings(c, l).forEach((s) => out.add(s));
  return out;
}
