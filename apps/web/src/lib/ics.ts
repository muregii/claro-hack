import type { DischargeCase, FollowUp, Lang, Medication } from '@claro/shared';
import { STRINGS } from './i18n';

/**
 * Minimal RFC 5545 calendar generator. It only serializes times and text that the
 * care team authored in the sample data; it never derives a schedule from prose.
 */
export type IcsStart = { kind: 'floating'; local: string } | { kind: 'utc'; iso: string };

export interface IcsEvent {
  uid: string;
  summary: string;
  description: string;
  start: IcsStart;
  durationMinutes: number;
  rrule?: string;
}

export function escapeText(s: string): string {
  return s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

/** Fold a content line to at most 75 octets per physical line (RFC 5545 §3.1). */
export function foldLine(line: string): string {
  const enc = new TextEncoder();
  const parts: string[] = [];
  let current = '';
  let bytes = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    const limit = parts.length === 0 ? 75 : 74; // continuation lines start with a space
    if (bytes + n > limit) {
      parts.push(current);
      current = '';
      bytes = 0;
    }
    current += ch;
    bytes += n;
  }
  parts.push(current);
  return parts.join('\r\n ');
}

function utcStamp(d: Date): string {
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

function formatStart(start: IcsStart): string {
  if (start.kind === 'utc') return utcStamp(new Date(start.iso));
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(start.local);
  if (!m) throw new Error(`Invalid floating time: ${start.local}`);
  return `${m[1]}${m[2]}${m[3]}T${m[4]}${m[5]}00`;
}

export function buildIcs(events: IcsEvent[], opts: { now?: Date } = {}): string {
  const stamp = utcStamp(opts.now ?? new Date());
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Claro//Patient prototype//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  for (const e of events) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${e.uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${formatStart(e.start)}`,
      `DURATION:PT${e.durationMinutes}M`,
      ...(e.rrule ? [`RRULE:${e.rrule}`] : []),
      `SUMMARY:${escapeText(e.summary)}`,
      `DESCRIPTION:${escapeText(e.description)}`,
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return lines.map(foldLine).join('\r\n') + '\r\n';
}

export function medicationIcs(c: DischargeCase, med: Medication, lang: Lang, now?: Date): string {
  const t = STRINGS[lang];
  const description = [med.name[lang], med.dose[lang], med.schedule[lang], c.clinicName[lang], t.calendarFooter].join('\n');
  return buildIcs(
    med.calendar.events.map((e, i) => ({
      uid: `${c.id}-${med.id}-${i}@claro.example`,
      summary: t.calendarMedTitle,
      description,
      start: { kind: 'floating', local: e.startLocal },
      durationMinutes: e.durationMinutes,
      rrule: e.rrule,
    })),
    { now },
  );
}

export function followUpIcs(c: DischargeCase, f: FollowUp, lang: Lang, now?: Date): string {
  const t = STRINGS[lang];
  return buildIcs(
    [
      {
        uid: `${c.id}-${f.id}@claro.example`,
        summary: t.calendarVisitTitle,
        description: [f.what[lang], f.when[lang], c.clinicName[lang], t.calendarFooter].join('\n'),
        start: { kind: 'utc', iso: f.calendar.startUtc },
        durationMinutes: f.calendar.durationMinutes,
      },
    ],
    { now },
  );
}

export function downloadIcs(filename: string, ics: string): void {
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
