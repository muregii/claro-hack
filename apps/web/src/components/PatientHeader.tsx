import { LANGS, type DischargeCase, type Lang } from '@claro/shared';
import { useId } from 'react';
import logo from '../../../../docs/assets/claro-logo.png';
import { LANGUAGE_NAMES } from '../lib/i18n';
import type { TextSize } from '../lib/state';
import { useT } from '../lib/useCase';
import { Icon } from './Icon';
import { Med } from './Med';

export function PatientHeader({ c }: { c?: DischargeCase }) {
  const { t, lang, setLang, textSize, setTextSize } = useT();
  const langId = useId();
  return (
    <header className="patient-header">
      <div className="patient-header__inner">
        <div className="brand">
          <img className="brand__logo" src={logo} alt={t.claro} width={976} height={441} />
          {c && <Med className="brand__clinic" text={c.clinicName[lang]} />}
        </div>
        <div className="prefs">
          <div className="prefs__item">
            <label className="prefs__label" htmlFor={langId}>
              <Icon name="globe" size={20} />
              {t.language}
            </label>
            <select
              id={langId}
              className="select"
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
            >
              {LANGS.map((l) => (
                <option key={l} value={l} lang={l}>
                  {LANGUAGE_NAMES[l]}
                </option>
              ))}
            </select>
          </div>
          <fieldset className="prefs__item segmented">
            <legend className="prefs__label">{t.textSize}</legend>
            <div className="segmented__options">
              {(['standard', 'large'] as TextSize[]).map((s) => (
                <label key={s} className="segmented__option">
                  <input
                    type="radio"
                    name="text-size"
                    value={s}
                    checked={textSize === s}
                    onChange={() => setTextSize(s)}
                  />
                  <span>{s === 'standard' ? t.standard : t.large}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>
    </header>
  );
}
