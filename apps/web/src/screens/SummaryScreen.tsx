import type { DischargeCase } from '@claro/shared';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Med } from '../components/Med';
import { PatientPage } from '../components/PatientPage';
import { useT } from '../lib/useCase';

export function SummaryScreen({ c }: { c: DischargeCase }) {
  const { t, lang } = useT();
  return (
    <PatientPage c={c} step={2} screen="summary" title={t.nextSteps} pageKey="summary" back={`/p/${c.id}`}>
      <div className="provenance">
        <Med as="p" className="case-title" text={c.title[lang]} />
        <p className="with-icon support">
          <Icon name="document" />
          <Med text={c.reviewedOn[lang]} />
        </p>
        <p className="badge badge--info">{t.fictionalSample}</p>
      </div>
      {c.summary.map((s) => (
        <section key={s.id} className="card instruction" aria-labelledby={`sec-${s.id}`}>
          <Med as="h2" id={`sec-${s.id}`} className="section-title" text={s.heading[lang]} />
          <ul className="instruction__list">
            {s.items.map((item, i) => (
              <li key={i}>
                <Med text={item[lang]} />
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div className="task stack">
        <p className="support">{t.checkUnderstoodHelp}</p>
        <Link className="btn btn--primary" to={`/p/${c.id}/check/1`}>
          {t.checkUnderstood}
          <Icon name="arrow-right" />
        </Link>
      </div>
    </PatientPage>
  );
}
