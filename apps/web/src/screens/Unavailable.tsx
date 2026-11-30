import { PatientHeader } from '../components/PatientHeader';
import { SkipLink, useDocumentPrefs } from '../components/PatientPage';
import { Icon } from '../components/Icon';
import { useT } from '../lib/useCase';

export function Unavailable() {
  const { t, lang, textSize } = useT();
  useDocumentPrefs(lang, textSize);
  return (
    <div className="patient">
      <SkipLink />
      <PatientHeader />
      <main id="main" className="patient-main" tabIndex={-1}>
        <section className="card alert" aria-labelledby="unavailable">
          <h1 id="unavailable" className="page-title with-icon">
            <Icon name="info" size={28} />
            {t.unavailable}
          </h1>
          <p>{t.unavailableHelp}</p>
        </section>
      </main>
    </div>
  );
}
