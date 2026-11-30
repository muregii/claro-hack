import { LANGS, type DischargeCase } from '@claro/shared';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { PatientPage } from '../components/PatientPage';
import { LANGUAGE_NAMES } from '../lib/i18n';
import { useT } from '../lib/useCase';

export function LanguageScreen({ c }: { c: DischargeCase }) {
  const { t, lang, setLang } = useT();
  const navigate = useNavigate();
  return (
    <PatientPage c={c} step={1} screen="language" title={t.chooseLanguage} pageKey="language">
      <form
        className="stack task"
        onSubmit={(e) => {
          e.preventDefault();
          navigate(`/p/${c.id}/summary`);
        }}
      >
        <fieldset className="choices">
          <legend className="support">{t.chooseLanguageHelp}</legend>
          {LANGS.map((l) => (
            <label key={l} className="choice" lang={l}>
              <input type="radio" name="language" value={l} checked={lang === l} onChange={() => setLang(l)} />
              <span className="choice__text">{LANGUAGE_NAMES[l]}</span>
            </label>
          ))}
        </fieldset>
        <button type="submit" className="btn btn--primary">
          {t.continue}
          <Icon name="arrow-right" />
        </button>
      </form>
    </PatientPage>
  );
}
