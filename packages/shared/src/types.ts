/**
 * Claro shared types.
 *
 * Every field typed `Localized` holds care-team-authored text. The apps render these
 * strings verbatim; they never generate, rewrite, translate, or infer medical content.
 */
export type Lang = 'en' | 'es';
export const LANGS: readonly Lang[] = ['en', 'es'];

/** A care-team string, pre-written in every supported language. */
export type Localized = Record<Lang, string>;

export interface SummarySection {
  id: string;
  heading: Localized;
  items: Localized[];
}

export interface TeachBackOption {
  id: string;
  text: Localized;
}

export interface TeachBackQuestion {
  id: string;
  prompt: Localized;
  options: TeachBackOption[];
  correctOptionId: string;
  /** The care-team sentence this question checks, shown verbatim after an answer. */
  source: Localized;
}

/**
 * Calendar data authored with the care plan. Medication times are floating local
 * times (the patient's own clock); an RRULE is authored, never computed from text.
 */
export interface MedicationCalendar {
  events: { startLocal: string; durationMinutes: number; rrule: string }[];
}

export interface Medication {
  id: string;
  name: Localized;
  dose: Localized;
  schedule: Localized;
  calendar: MedicationCalendar;
}

export interface FollowUp {
  id: string;
  what: Localized;
  when: Localized;
  /** Appointment start as a UTC instant, authored with the care plan. */
  calendar: { startUtc: string; durationMinutes: number };
}

export interface DischargeCase {
  id: string;
  /** Always true in this prototype: no real patient information. */
  fictional: true;
  clinicName: Localized;
  title: Localized;
  reviewedOn: Localized;
  summary: SummarySection[];
  teachBack: TeachBackQuestion[];
  medications: Medication[];
  followUps: FollowUp[];
}
