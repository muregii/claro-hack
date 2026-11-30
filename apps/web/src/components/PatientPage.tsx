import type { DischargeCase } from '@claro/shared';
import { useEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { PatientScreen } from '../lib/state';
import { useT } from '../lib/useCase';
import { AskCareTeam } from './AskCareTeam';
import { Icon } from './Icon';
import { PatientHeader } from './PatientHeader';

const TOTAL_STEPS = 4;
let firstRender = true;

export function useDocumentPrefs(lang: string, textSize: string | null) {
  useEffect(() => {
    document.documentElement.lang = lang;
    if (textSize) document.documentElement.dataset.textSize = textSize;
    else delete document.documentElement.dataset.textSize;
  }, [lang, textSize]);
}

/** Move focus to the new page heading after in-app navigation (not on first load). */
export function useFocusHeading(key: string) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (firstRender) {
      firstRender = false;
      return;
    }
    ref.current?.focus();
  }, [key]);
  return ref;
}

export function SkipLink() {
  const { t } = useT();
  return (
    <a className="skip-link" href="#main">
      {t.skipToMain}
    </a>
  );
}

export function StepIndicator({ step }: { step: number }) {
  const { t } = useT();
  return (
    <div className="steps">
      <p className="steps__text">
        <span>{t.stepOf(step, TOTAL_STEPS)}</span>
        <span className="steps__name"> · {t.steps[step - 1]}</span>
      </p>
      <ol className="steps__bar" aria-hidden="true">
        {Array.from({ length: TOTAL_STEPS }, (_, i) => (
          <li key={i} className={i < step ? 'is-done' : undefined} />
        ))}
      </ol>
    </div>
  );
}

export function PatientPage({
  c,
  step,
  screen,
  title,
  pageKey,
  questionId,
  back,
  children,
}: {
  c: DischargeCase;
  step: number;
  screen: PatientScreen;
  title: string;
  pageKey: string;
  questionId?: string;
  back?: string;
  children: ReactNode;
}) {
  const { t, lang, textSize } = useT();
  useDocumentPrefs(lang, textSize);
  const headingRef = useFocusHeading(pageKey);
  useEffect(() => {
    document.title = `${title} · Claro`;
  }, [title]);

  return (
    <div className="patient">
      <SkipLink />
      <PatientHeader c={c} />
      <main id="main" className="patient-main" tabIndex={-1}>
        <div className="page-top">
          {back && (
            <Link className="back-link" to={back}>
              <Icon name="arrow-left" />
              {t.back}
            </Link>
          )}
          <StepIndicator step={step} />
        </div>
        <h1 ref={headingRef} tabIndex={-1} className="page-title">
          {title}
        </h1>
        {children}
        <AskCareTeam key={pageKey} caseId={c.id} screen={screen} questionId={questionId} />
      </main>
      <footer className="patient-footer">
        <p className="badge badge--info">{t.fictionalSample}</p>
        <p className="support">{t.fictionalNotice}</p>
      </footer>
    </div>
  );
}
