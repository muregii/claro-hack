import { useId, useState, type FormEvent } from 'react';
import type { PatientScreen } from '../lib/state';
import { useT } from '../lib/useCase';
import { Icon } from './Icon';

export function AskCareTeam({
  caseId,
  screen,
  questionId,
}: {
  caseId: string;
  screen: PatientScreen;
  questionId?: string;
}) {
  const { t, addFlag } = useT();
  const id = useId();
  const [text, setText] = useState('');
  const [error, setError] = useState(false);
  const [saved, setSaved] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const value = text.trim();
    if (!value) {
      setError(true);
      setSaved(false);
      document.getElementById(`${id}-q`)?.focus();
      return;
    }
    addFlag({ kind: 'question', caseId, text: value, screen, ...(questionId ? { questionId } : {}) });
    setText('');
    setError(false);
    setSaved(true);
  }

  return (
    <section className="ask card card--soft" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="section-title with-icon">
        <Icon name="help" />
        {t.ask}
      </h2>
      <form onSubmit={onSubmit} noValidate className="stack">
        <div className="field">
          <label className="field__label" htmlFor={`${id}-q`}>
            {t.yourQuestion}
          </label>
          <p id={`${id}-help`} className="support">
            {t.askHelp}
          </p>
          {error && (
            <p id={`${id}-err`} className="field__error">
              <Icon name="alert" size={20} />
              {t.askEmpty}
            </p>
          )}
          <textarea
            id={`${id}-q`}
            className="textarea"
            rows={3}
            value={text}
            aria-invalid={error || undefined}
            aria-describedby={error ? `${id}-err ${id}-help` : `${id}-help`}
            onChange={(e) => {
              setText(e.target.value);
              if (saved) setSaved(false);
            }}
          />
        </div>
        <button type="submit" className="btn btn--secondary">
          <Icon name="send" />
          {t.sendToCareTeam}
        </button>
        <p role="status" className={saved ? 'status status--success' : 'status'}>
          {saved && (
            <>
              <Icon name="check" />
              {t.askSaved}
            </>
          )}
        </p>
      </form>
    </section>
  );
}
