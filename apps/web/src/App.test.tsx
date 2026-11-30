import { ankleCase, pneumoniaCase } from '@claro/shared';
import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { readFlags, renderAt } from './test/render';

const P = `/p/${pneumoniaCase.id}`;

describe('language picker', () => {
  it('persists the chosen language, sets the page language, and continues to the summary', async () => {
    const { user } = renderAt(P);
    expect(screen.getByRole('heading', { level: 1, name: 'Choose your language' })).toBeInTheDocument();
    expect(screen.getByText('Step 1 of 4')).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: 'Español' }));
    await user.click(screen.getByRole('button', { name: 'Continuar' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Sus próximos pasos' })).toBeInTheDocument();
    expect(localStorage.getItem('claro.lang')).toBe('"es"');
    expect(document.documentElement.lang).toBe('es');
    expect(screen.getByText(pneumoniaCase.summary[0]!.items[0]!.es)).toBeInTheDocument();
  });

  it('shows a plain unavailable state for an unknown case link', () => {
    renderAt('/p/not-a-case');
    expect(screen.getByRole('heading', { level: 1, name: 'These instructions aren’t available' })).toBeInTheDocument();
  });
});

describe('text size', () => {
  it('switches to Large on the root element, persists it, and keeps the same actions', async () => {
    const { user } = renderAt(`${P}/summary`);
    const before = screen.getAllByRole('button').length + screen.getAllByRole('link').length;
    await user.click(screen.getByRole('radio', { name: 'Large' }));
    expect(document.documentElement.dataset.textSize).toBe('large');
    expect(localStorage.getItem('claro.textSize')).toBe('"large"');
    const after = screen.getAllByRole('button').length + screen.getAllByRole('link').length;
    expect(after).toBe(before);
    await user.click(screen.getByRole('radio', { name: 'Standard' }));
    expect(document.documentElement.dataset.textSize).toBe('standard');
  });
});

describe('summary', () => {
  it('shows every care-team instruction, provenance, the fictional-sample label, and one primary action', () => {
    renderAt(`${P}/summary`);
    for (const s of pneumoniaCase.summary) {
      expect(screen.getByRole('heading', { name: s.heading.en })).toBeInTheDocument();
      for (const item of s.items) expect(screen.getByText(item.en)).toBeInTheDocument();
    }
    expect(screen.getByText(pneumoniaCase.reviewedOn.en)).toBeInTheDocument();
    expect(screen.getAllByText('Fictional sample').length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: 'Check what I understood' })).toHaveAttribute(
      'href',
      `${P}/check/1`,
    );
  });
});

describe('teach-back', () => {
  const q1 = pneumoniaCase.teachBack[0]!;
  const wrong = q1.options.find((o) => o.id !== q1.correctOptionId)!;
  const right = q1.options.find((o) => o.id === q1.correctOptionId)!;

  it('asks one question at a time and requires an answer', async () => {
    const { user } = renderAt(`${P}/check/1`);
    expect(screen.getByText(`Question 1 of ${pneumoniaCase.teachBack.length}`)).toBeInTheDocument();
    expect(screen.getAllByRole('group', { name: q1.prompt.en })).toHaveLength(1);
    await user.click(screen.getByRole('button', { name: 'Check my answer' }));
    expect(screen.getByText('Choose an answer to continue.')).toBeInTheDocument();
  });

  it('on a wrong answer shows the care-team source sentence and lets the patient flag it', async () => {
    const { user } = renderAt(`${P}/check/1`);
    await user.click(screen.getByRole('radio', { name: wrong.text.en }));
    await user.click(screen.getByRole('button', { name: 'Check my answer' }));
    const feedback = screen.getByRole('region', { name: 'Let’s review this step together' });
    expect(within(feedback).getByText(q1.source.en)).toBeInTheDocument();
    await user.click(within(feedback).getByRole('button', { name: 'Flag for my care team' }));
    expect(within(feedback).getByText('Flagged for your care team')).toBeInTheDocument();
    expect(within(feedback).queryByRole('button', { name: 'Flag for my care team' })).not.toBeInTheDocument();
    expect(readFlags()).toMatchObject([
      { kind: 'teach-back', caseId: pneumoniaCase.id, questionId: q1.id, chosenOptionId: wrong.id, lang: 'en' },
    ]);
  });

  it('on a right answer confirms with the source sentence and no flag action', async () => {
    const { user } = renderAt(`${P}/check/1`);
    await user.click(screen.getByRole('radio', { name: right.text.en }));
    await user.click(screen.getByRole('button', { name: 'Check my answer' }));
    const feedback = screen.getByRole('region', { name: 'This matches your care team’s instructions' });
    expect(within(feedback).getByText(q1.source.en)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Flag for my care team' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Next question' })).toHaveAttribute('href', `${P}/check/2`);
  });

  it('end screen separates what was understood from what was flagged', async () => {
    const { user } = renderAt(`${P}/check/1`);
    const qs = pneumoniaCase.teachBack;
    for (const [i, q] of qs.entries()) {
      const pick = i === 0 ? q.options.find((o) => o.id !== q.correctOptionId)! : q.options.find((o) => o.id === q.correctOptionId)!;
      await user.click(screen.getByRole('radio', { name: pick.text.en }));
      await user.click(screen.getByRole('button', { name: 'Check my answer' }));
      if (i === 0) await user.click(screen.getByRole('button', { name: 'Flag for my care team' }));
      await user.click(screen.getByRole('link', { name: i === qs.length - 1 ? 'See my answers' : 'Next question' }));
    }
    const understood = screen.getByRole('region', { name: 'What matched your care team’s instructions' });
    const flagged = screen.getByRole('region', { name: 'Flagged for your care team' });
    for (const q of qs.slice(1)) expect(within(understood).getByText(q.prompt.en)).toBeInTheDocument();
    expect(within(flagged).getByText(qs[0]!.prompt.en)).toBeInTheDocument();
    expect(within(understood).queryByText(qs[0]!.prompt.en)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go to my reminders' })).toBeInTheDocument();
  });

  it('end screen lets the patient flag a missed question they had not flagged yet', async () => {
    const q = pneumoniaCase.teachBack[1]!;
    const miss = q.options.find((o) => o.id !== q.correctOptionId)!;
    localStorage.setItem(
      'claro.progress',
      JSON.stringify({ [pneumoniaCase.id]: { answers: { [q.id]: miss.id }, done: {} } }),
    );
    const { user } = renderAt(`${P}/check/results`);
    const review = screen.getByRole('region', { name: 'To review with your care team' });
    expect(within(review).getByText(q.source.en)).toBeInTheDocument();
    await user.click(within(review).getByRole('button', { name: 'Flag for my care team' }));
    const flagged = screen.getByRole('region', { name: 'Flagged for your care team' });
    expect(within(flagged).getByText(q.prompt.en)).toBeInTheDocument();
    expect(readFlags()).toHaveLength(1);
  });
});

describe('reminders', () => {
  it('lists medicines and follow-ups with verbatim details and lets the patient mark them done', async () => {
    const { user } = renderAt(`/p/${ankleCase.id}/reminders`);
    const med = ankleCase.medications[0]!;
    expect(screen.getByRole('heading', { name: med.name.en })).toBeInTheDocument();
    expect(screen.getByText(med.dose.en)).toBeInTheDocument();
    expect(screen.getByText(med.schedule.en)).toBeInTheDocument();
    for (const f of ankleCase.followUps) {
      expect(screen.getByRole('heading', { name: f.what.en })).toBeInTheDocument();
      expect(screen.getByText(f.when.en)).toBeInTheDocument();
    }
    const card = screen.getByRole('article', { name: med.name.en });
    await user.click(within(card).getByRole('checkbox', { name: 'Mark as done' }));
    expect(within(card).getByText('Marked done by you')).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem('claro.progress')!)[ankleCase.id].done[med.id]).toBe(true);
    await user.click(within(card).getByRole('checkbox', { name: 'Mark as done' }));
    expect(within(card).queryByText('Marked done by you')).not.toBeInTheDocument();
  });

  it('downloads an .ics file from “Add to calendar”', async () => {
    const createObjectURL = vi.fn((_b: Blob) => 'blob:claro');
    const revokeObjectURL = vi.fn();
    Object.assign(URL, { createObjectURL, revokeObjectURL });
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    const { user } = renderAt(`/p/${ankleCase.id}/reminders`);
    const f = ankleCase.followUps[0]!;
    const card = screen.getByRole('article', { name: f.what.en });
    await user.click(within(card).getByRole('button', { name: 'Add to calendar' }));
    expect(click).toHaveBeenCalledTimes(1);
    const blob = createObjectURL.mock.calls[0]![0];
    expect(blob.type).toBe('text/calendar;charset=utf-8');
    const text = await new Promise<string>((resolve) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result as string);
      r.readAsText(blob);
    });
    expect(text).toContain('DTSTART:20261208T153000Z');
    click.mockRestore();
  });
});

describe('ask my care team', () => {
  const screens = ['', '/summary', '/check/1', '/check/results', '/reminders'];

  it.each(screens)('is available on the patient screen %s', (suffix) => {
    renderAt(`${P}${suffix}`);
    expect(screen.getByRole('region', { name: 'Ask my care team' })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Your question' })).toBeInTheDocument();
  });

  it('explains an empty question and then saves a free-text flag', async () => {
    const { user } = renderAt(`${P}/reminders`);
    const region = screen.getByRole('region', { name: 'Ask my care team' });
    const send = within(region).getByRole('button', { name: 'Send to my care team' });
    await user.click(send);
    const box = within(region).getByRole('textbox', { name: 'Your question' });
    expect(box).toHaveAttribute('aria-invalid', 'true');
    expect(box).toHaveAccessibleDescription(expect.stringContaining('Write your question before sending.'));
    await user.type(box, 'Can I take the medicine with milk?');
    await user.click(send);
    expect(within(region).getByRole('status')).toHaveTextContent('Saved for your care team');
    expect(box).toHaveValue('');
    expect(readFlags()).toMatchObject([
      { kind: 'question', caseId: pneumoniaCase.id, text: 'Can I take the medicine with milk?', screen: 'reminders' },
    ]);
  });
});

describe('clinic view', () => {
  it('shows an empty state per case when there are no flags', () => {
    renderAt('/clinic');
    expect(screen.getByRole('heading', { level: 1, name: 'Patient flags' })).toBeInTheDocument();
    expect(screen.getAllByText('No flags for this case yet.')).toHaveLength(2);
  });

  it('lists flags under the right case, read-only', () => {
    const q = ankleCase.teachBack[0]!;
    localStorage.setItem(
      'claro.flags',
      JSON.stringify([
        { id: '1', kind: 'teach-back', caseId: ankleCase.id, questionId: q.id, chosenOptionId: 'a', lang: 'es', createdAt: '2026-11-30T15:00:00Z' },
        { id: '2', kind: 'question', caseId: pneumoniaCase.id, text: '¿Puedo bañarme?', screen: 'summary', lang: 'es', createdAt: '2026-11-30T16:00:00Z' },
      ]),
    );
    renderAt('/clinic');
    const ankle = screen.getByRole('region', { name: ankleCase.title.en });
    expect(within(ankle).getByText(q.prompt.en)).toBeInTheDocument();
    expect(within(ankle).getByText(q.options[0]!.text.en)).toBeInTheDocument();
    const pneu = screen.getByRole('region', { name: pneumoniaCase.title.en });
    expect(within(pneu).getByText('¿Puedo bañarme?')).toHaveAttribute('lang', 'es');
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
