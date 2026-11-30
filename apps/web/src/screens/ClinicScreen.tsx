import { CASES, type DischargeCase } from '@claro/shared';
import { useEffect } from 'react';
import logo from '../../../../docs/assets/claro-logo.png';
import { Med } from '../components/Med';
import { LANGUAGE_NAMES } from '../lib/i18n';
import { useAppState, type Flag } from '../lib/state';

const SCREEN_LABELS: Record<string, string> = {
  language: 'Language',
  summary: 'Your next steps',
  'teach-back': 'Teach-back question',
  results: 'Teach-back answers',
  reminders: 'Reminders',
};

const timeFmt = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' });

function FlagItem({ c, f }: { c: DischargeCase; f: Flag }) {
  const q = f.questionId ? c.teachBack.find((x) => x.id === f.questionId) : undefined;
  const rows: [string, React.ReactNode][] = [];
  if (f.kind === 'teach-back') {
    if (!q) return null;
    rows.push(['Question', <Med text={q.prompt.en} />]);
    const chosen = q.options.find((o) => o.id === f.chosenOptionId);
    if (chosen) rows.push(['Patient chose', <Med text={chosen.text.en} />]);
    rows.push(['Care-team source', <Med text={q.source.en} />]);
  } else {
    rows.push(['Patient wrote', <span lang={f.lang}>{f.text}</span>]);
    rows.push(['Asked from', SCREEN_LABELS[f.screen] ?? f.screen]);
    if (q) rows.push(['While on question', <Med text={q.prompt.en} />]);
  }
  rows.push(['Patient language', LANGUAGE_NAMES[f.lang]]);
  return (
    <li className="card flag">
      <p className="badge badge--caution">{f.kind === 'teach-back' ? 'Teach-back flag' : 'Patient question'}</p>
      <p className="support tabular">
        <time dateTime={f.createdAt}>{timeFmt.format(new Date(f.createdAt))}</time>
      </p>
      <dl className="details">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="label">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </li>
  );
}

export function ClinicScreen() {
  const { flags } = useAppState();
  useEffect(() => {
    document.documentElement.lang = 'en';
    delete document.documentElement.dataset.textSize;
    document.title = 'Patient flags · Claro clinic';
  }, []);
  return (
    <div className="clinic">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <header className="clinic-header">
        <img className="brand__logo" src={logo} alt="Claro" width={976} height={441} />
        <p className="label">Clinic view</p>
      </header>
      <main id="main" className="clinic-main" tabIndex={-1}>
        <h1 className="page-title">Patient flags</h1>
        <p className="support">
          Read-only. Fictional sample cases; flags are stored in this browser only. Newest first.
        </p>
        <div className="clinic-grid">
          {CASES.map((c) => {
            const list = flags.filter((f) => f.caseId === c.id).slice().reverse();
            return (
              <section key={c.id} className="stack" aria-labelledby={`case-${c.id}`}>
                <Med as="h2" id={`case-${c.id}`} className="section-title" text={c.title.en} />
                <Med as="p" className="support" text={c.clinicName.en} />
                <p className="label tabular">
                  {list.length} {list.length === 1 ? 'flag' : 'flags'}
                </p>
                {list.length ? (
                  <ul className="flag-list">
                    {list.map((f) => (
                      <FlagItem key={f.id} c={c} f={f} />
                    ))}
                  </ul>
                ) : (
                  <p className="card empty">No flags for this case yet.</p>
                )}
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}
