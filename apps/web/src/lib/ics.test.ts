import { ankleCase, pneumoniaCase } from '@claro/shared';
import { describe, expect, it } from 'vitest';
import { buildIcs, escapeText, foldLine, followUpIcs, medicationIcs } from './ics';

const NOW = new Date('2026-11-30T12:00:00Z');

function unfold(ics: string) {
  return ics.replace(/\r\n /g, '');
}

describe('escapeText', () => {
  it('escapes RFC 5545 special characters', () => {
    expect(escapeText('a,b;c\\d\ne')).toBe('a\\,b\;c\\\\d\\ne');
  });
});

describe('foldLine', () => {
  it('leaves short lines alone', () => {
    expect(foldLine('SUMMARY:short')).toBe('SUMMARY:short');
  });
  it('folds lines longer than 75 octets without splitting multi-byte characters', () => {
    const line = 'DESCRIPTION:' + 'ñ'.repeat(80);
    const folded = foldLine(line);
    for (const part of folded.split('\r\n')) {
      expect(new TextEncoder().encode(part).length).toBeLessThanOrEqual(75);
    }
    expect(folded.replace(/\r\n /g, '')).toBe(line);
  });
});

describe('buildIcs', () => {
  const ics = buildIcs(
    [
      {
        uid: 'u1@claro.example',
        summary: 'Medicine reminder',
        description: 'Line one\nLine, two',
        start: { kind: 'floating', local: '2026-12-01T08:00' },
        durationMinutes: 15,
        rrule: 'FREQ=DAILY;COUNT=5',
      },
      {
        uid: 'u2@claro.example',
        summary: 'Care team appointment',
        description: 'Visit',
        start: { kind: 'utc', iso: '2026-12-04T15:30:00Z' },
        durationMinutes: 30,
      },
    ],
    { now: NOW },
  );

  it('wraps events in a VCALENDAR with CRLF line endings', () => {
    expect(ics.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:')).toBe(true);
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
    expect(ics.replace(/\r\n/g, '')).not.toMatch(/\n/);
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(2);
    expect(ics.match(/END:VEVENT/g)).toHaveLength(2);
  });

  it('writes floating local start times for medicines and UTC for appointments', () => {
    const text = unfold(ics);
    expect(text).toContain('DTSTART:20261201T080000\r\n');
    expect(text).toContain('DTSTART:20261204T153000Z\r\n');
    expect(text).toContain('DURATION:PT15M');
    expect(text).toContain('DURATION:PT30M');
    expect(text).toContain('RRULE:FREQ=DAILY;COUNT=5');
    expect(text).toContain('DTSTAMP:20261130T120000Z');
    expect(text).toContain('UID:u1@claro.example');
  });

  it('escapes descriptions and does not add alarms', () => {
    const text = unfold(ics);
    expect(text).toContain('DESCRIPTION:Line one\\nLine\\, two');
    expect(text).not.toContain('VALARM');
  });
});

describe('care-plan calendar files', () => {
  it('builds one event per authored medication time, with verbatim details', () => {
    const med = pneumoniaCase.medications[0]!;
    const text = unfold(medicationIcs(pneumoniaCase, med, 'en', NOW));
    expect(text.match(/BEGIN:VEVENT/g)).toHaveLength(med.calendar.events.length);
    expect(text).toContain('DTSTART:20261201T220000');
    expect(text).toContain(escapeText(med.name.en));
    expect(text).toContain(escapeText(med.dose.en));
    expect(text).toContain(escapeText(med.schedule.en));
  });

  it('keeps the medicine name out of the event title by default', () => {
    const med = pneumoniaCase.medications[0]!;
    const text = unfold(medicationIcs(pneumoniaCase, med, 'es', NOW));
    const summaries = text.split('\r\n').filter((l) => l.startsWith('SUMMARY:'));
    expect(summaries.length).toBeGreaterThan(0);
    for (const s of summaries) expect(s).not.toContain(med.name.es);
    expect(text).toContain(escapeText(med.schedule.es));
  });

  it('builds a follow-up appointment at the authored UTC time', () => {
    const f = ankleCase.followUps[1]!;
    const text = unfold(followUpIcs(ankleCase, f, 'es', NOW));
    expect(text).toContain('DTSTART:20261215T190000Z');
    expect(text).toContain('DURATION:PT60M');
    expect(text).toContain(escapeText(f.what.es));
    expect(text).toContain(escapeText(f.when.es));
  });
});
