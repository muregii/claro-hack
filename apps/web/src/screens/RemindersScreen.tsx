import type { DischargeCase } from '@claro/shared';
import { useId, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Med } from '../components/Med';
import { PatientPage } from '../components/PatientPage';
import { downloadIcs, followUpIcs, medicationIcs } from '../lib/ics';
import { useT } from '../lib/useCase';

function ReminderCard({
  caseId,
  itemId,
  title,
  details,
  onCalendar,
}: {
  caseId: string;
  itemId: string;
  title: string;
  details: [label: string, value: string][];
  onCalendar: () => void;
}) {
  const { t, progress, setDone } = useT();
  const id = useId();
  const done = !!progress(caseId).done[itemId];
  return (
    <article className="card reminder" aria-labelledby={`${id}-t`}>
      <Med as="h3" id={`${id}-t`} className="reminder__title" text={title} />
      <dl className="details">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt className="label">{label}</dt>
            <dd>
              <Med text={value} />
            </dd>
          </div>
        ))}
      </dl>
      <div className="reminder__actions">
        <label className="check">
          <input type="checkbox" checked={done} onChange={(e) => setDone(caseId, itemId, e.target.checked)} />
          <span>{t.markDone}</span>
        </label>
        <p className="status status--success" aria-live="polite">
          {done && (
            <>
              <Icon name="check" />
              {t.markedDone}
            </>
          )}
        </p>
        <button type="button" className="btn btn--secondary" onClick={onCalendar}>
          <Icon name="calendar" />
          {t.addToCalendar}
        </button>
      </div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <section className="stack" aria-labelledby={id}>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function RemindersScreen({ c }: { c: DischargeCase }) {
  const { t, lang } = useT();
  return (
    <PatientPage c={c} step={4} screen="reminders" title={t.reminders} pageKey="reminders" back={`/p/${c.id}/check/results`}>
      <div className="stack">
        <p className="with-icon">
          <Icon name="document" />
          {t.remindersHelp}
        </p>
        <p className="support with-icon">
          <Icon name="calendar" />
          {t.calendarHelp}
        </p>
      </div>
      <Section title={t.medicines}>
        {c.medications.map((m) => (
          <ReminderCard
            key={m.id}
            caseId={c.id}
            itemId={m.id}
            title={m.name[lang]}
            details={[
              [t.dose, m.dose[lang]],
              [t.when, m.schedule[lang]],
            ]}
            onCalendar={() => downloadIcs(`claro-${c.id}-${m.id}.ics`, medicationIcs(c, m, lang))}
          />
        ))}
      </Section>
      <Section title={t.followUps}>
        {c.followUps.map((f) => (
          <ReminderCard
            key={f.id}
            caseId={c.id}
            itemId={f.id}
            title={f.what[lang]}
            details={[[t.when, f.when[lang]]]}
            onCalendar={() => downloadIcs(`claro-${c.id}-${f.id}.ics`, followUpIcs(c, f, lang))}
          />
        ))}
      </Section>
      <p>
        <Link className="text-link" to={`/p/${c.id}/summary`}>
          {t.backToSummary}
        </Link>
      </p>
    </PatientPage>
  );
}
