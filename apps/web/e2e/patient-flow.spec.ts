import { readFile } from 'node:fs/promises';
import { CASES, LANGS } from '@claro/shared';
import { expect, test } from '@playwright/test';
import { LANGUAGE_NAMES, STRINGS } from '../src/lib/i18n';
import { checkPatientScreen, expectNoAxeViolations } from './helpers';

const SIZES = ['standard', 'large'] as const;

for (const c of CASES) {
  for (const lang of LANGS) {
    for (const size of SIZES) {
      test(`${c.id} · ${lang} · ${size} text: complete the patient flow`, async ({ page }) => {
        const t = STRINGS[lang];
        const label = (s: string) => `${c.id}/${lang}/${size}/${s}`;
        expect(page.viewportSize()?.width).toBe(375);

        // 1. Language picker
        await page.goto(`/p/${c.id}`);
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(STRINGS.en.chooseLanguage);
        if (size === 'large') await page.getByRole('radio', { name: STRINGS.en.large }).check();
        await expect(page.locator('html')).toHaveAttribute('data-text-size', size);
        await page.getByRole('radio', { name: LANGUAGE_NAMES[lang] }).check();
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.chooseLanguage);
        await checkPatientScreen(page, c, lang, label('language'));
        await page.getByRole('button', { name: t.continue }).click();

        // 2. Summary
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.nextSteps);
        for (const s of c.summary) for (const item of s.items) await expect(page.getByText(item[lang], { exact: true })).toBeVisible();
        await checkPatientScreen(page, c, lang, label('summary'));
        await page.getByRole('link', { name: t.checkUnderstood }).click();

        // 3. Teach-back: first answer wrong and flagged, the rest right
        for (const [i, q] of c.teachBack.entries()) {
          await expect(page.getByText(t.questionOf(i + 1, c.teachBack.length))).toBeVisible();
          await checkPatientScreen(page, c, lang, label(`question-${i + 1}`));
          const wrong = i === 0;
          const pick = q.options.find((o) => (wrong ? o.id !== q.correctOptionId : o.id === q.correctOptionId))!;
          await page.getByRole('radio', { name: pick.text[lang], exact: true }).check();
          await page.getByRole('button', { name: t.checkMyAnswer }).click();
          const feedback = page.getByRole('region', { name: wrong ? t.reviewTogether : t.matches });
          await expect(feedback.getByText(q.source[lang], { exact: true })).toBeVisible();
          if (wrong) {
            await feedback.getByRole('button', { name: t.flagForCareTeam }).click();
            await expect(feedback.getByText(t.flagged, { exact: true })).toBeVisible();
          } else {
            await expect(feedback.getByRole('button', { name: t.flagForCareTeam })).toHaveCount(0);
          }
          await checkPatientScreen(page, c, lang, label(`question-${i + 1}-feedback`));
          await page.getByRole('link', { name: i === c.teachBack.length - 1 ? t.seeAnswers : t.nextQuestion }).click();
        }

        // End screen: understood vs flagged
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.yourAnswers);
        const understood = page.getByRole('region', { name: t.understood });
        const flagged = page.getByRole('region', { name: t.flaggedList });
        await expect(flagged.getByText(c.teachBack[0]!.prompt[lang], { exact: true })).toBeVisible();
        for (const q of c.teachBack.slice(1)) await expect(understood.getByText(q.prompt[lang], { exact: true })).toBeVisible();

        // 5. Ask my care team (free text)
        const ask = page.getByRole('region', { name: t.ask });
        await ask.getByRole('button', { name: t.sendToCareTeam }).click();
        await expect(ask.getByText(t.askEmpty)).toBeVisible();
        await checkPatientScreen(page, c, lang, label('results-ask-error'));
        const question = lang === 'es' ? '¿Puedo ducharme mañana?' : 'Can I shower tomorrow?';
        await ask.getByRole('textbox', { name: t.yourQuestion }).fill(question);
        await ask.getByRole('button', { name: t.sendToCareTeam }).click();
        await expect(ask.getByRole('status')).toContainText(t.askSaved);
        await checkPatientScreen(page, c, lang, label('results'));
        await page.getByRole('link', { name: t.goToReminders }).click();

        // 4. Reminders
        await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.reminders);
        for (const m of c.medications) {
          const card = page.getByRole('article', { name: m.name[lang] });
          await expect(card.getByText(m.dose[lang], { exact: true })).toBeVisible();
          await expect(card.getByText(m.schedule[lang], { exact: true })).toBeVisible();
        }
        for (const f of c.followUps) {
          const card = page.getByRole('article', { name: f.what[lang] });
          await expect(card.getByText(f.when[lang], { exact: true })).toBeVisible();
        }
        const med = c.medications[0]!;
        const medCard = page.getByRole('article', { name: med.name[lang] });
        await medCard.getByRole('checkbox', { name: t.markDone }).check();
        await expect(medCard.getByText(t.markedDone)).toBeVisible();
        await checkPatientScreen(page, c, lang, label('reminders'));

        const [download] = await Promise.all([
          page.waitForEvent('download'),
          medCard.getByRole('button', { name: t.addToCalendar }).click(),
        ]);
        expect(download.suggestedFilename()).toMatch(/\.ics$/);
        const ics = await readFile((await download.path())!, 'utf8');
        expect(ics).toContain('BEGIN:VCALENDAR');
        expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(med.calendar.events.length);

        const visit = c.followUps[0]!;
        const [visitDownload] = await Promise.all([
          page.waitForEvent('download'),
          page.getByRole('article', { name: visit.what[lang] }).getByRole('button', { name: t.addToCalendar }).click(),
        ]);
        const visitIcs = await readFile((await visitDownload.path())!, 'utf8');
        expect(visitIcs).toContain(`DTSTART:${visit.calendar.startUtc.replace(/[-:]/g, '').replace('.000', '')}`);

        // Persistence across reload
        await page.reload();
        await expect(page.locator('html')).toHaveAttribute('data-text-size', size);
        await expect(page.locator('html')).toHaveAttribute('lang', lang);
        await expect(page.getByRole('article', { name: med.name[lang] }).getByRole('checkbox', { name: t.markDone })).toBeChecked();

        // Clinic view shows the flags, read-only
        await page.goto('/clinic');
        const section = page.getByRole('region', { name: c.title.en });
        await expect(section.getByText(c.teachBack[0]!.prompt.en, { exact: true }).first()).toBeVisible();
        await expect(section.getByText(question, { exact: true })).toBeVisible();
        await expect(page.getByRole('button')).toHaveCount(0);
        await expectNoAxeViolations(page, label('clinic'));
      });
    }
  }
}
