import type { DischargeCase, TeachBackQuestion } from '@claro/shared';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Med } from '../components/Med';
import { PatientPage } from '../components/PatientPage';
import { useT } from '../lib/useCase';

export function useIsFlagged(caseId: string) {
  const { flags } = useT();
  return (questionId: string) =>
    flags.some((f) => f.kind === 'teach-back' && f.caseId === caseId && f.questionId === questionId);
}

export function FlagButton({ caseId, q, chosenOptionId }: { caseId: string; q: TeachBackQuestion; chosenOptionId: string }) {
  const { t, addFlag } = useT();
  const isFlagged = useIsFlagged(caseId)(q.id);
  return (
    <div aria-live="polite">
      {isFlagged ? (
        <p className="status status--success">
          <Icon name="check" />
          {t.flagged}
        </p>
      ) : (
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() => addFlag({ kind: 'teach-back', caseId, questionId: q.id, chosenOptionId })}
        >
          <Icon name="bell" />
          {t.flagForCareTeam}
        </button>
      )}
    </div>
  );
}

export function TeachBackScreen({ c }: { c: DischargeCase }) {
  const n = Number(useParams().n);
  if (!Number.isInteger(n) || n < 1 || n > c.teachBack.length) return <Navigate to={`/p/${c.id}/check/1`} replace />;
  return <Question key={n} c={c} n={n} />;
}

function Question({ c, n }: { c: DischargeCase; n: number }) {
  const { t, lang, progress, answer } = useT();
  const q = c.teachBack[n - 1]!;
  const total = c.teachBack.length;
  const answered = progress(c.id).answers[q.id];
  const [selected, setSelected] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const justAnswered = useRef(false);
  const feedbackRef = useRef<HTMLHeadingElement>(null);
  const id = useId();

  useEffect(() => {
    if (answered && justAnswered.current) {
      justAnswered.current = false;
      feedbackRef.current?.focus();
    }
  }, [answered]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!selected) {
      setError(true);
      return;
    }
    justAnswered.current = true;
    answer(c.id, q.id, selected);
  }

  const isLast = n === total;
  const back = n === 1 ? `/p/${c.id}/summary` : `/p/${c.id}/check/${n - 1}`;
  const correct = answered === q.correctOptionId;
  const chosen = q.options.find((o) => o.id === answered);

  return (
    <PatientPage
      c={c}
      step={3}
      screen="teach-back"
      title={t.checkUnderstood}
      pageKey={`check-${n}`}
      questionId={q.id}
      back={back}
    >
      <div className="question-progress">
        <p className="support">{t.questionOf(n, total)}</p>
        <progress max={total} value={n} aria-hidden="true" />
      </div>

      {!answered ? (
        <>
          <details className="disclosure">
            <summary>
              <Icon name="document" />
              {t.reviewInstruction}
              <Icon name="chevron-down" size={20} />
            </summary>
            <blockquote className="source">
              <Med as="p" text={q.source[lang]} />
            </blockquote>
          </details>
          <form onSubmit={onSubmit} noValidate className="stack task">
            <fieldset
              className="choices"
              aria-invalid={error || undefined}
              aria-describedby={error ? `${id}-err` : undefined}
            >
              <legend className="question-prompt">
                <Med text={q.prompt[lang]} />
              </legend>
              {error && (
                <p id={`${id}-err`} className="field__error">
                  <Icon name="alert" size={20} />
                  {t.chooseAnswerError}
                </p>
              )}
              {q.options.map((o) => (
                <label key={o.id} className="choice">
                  <input
                    type="radio"
                    name={`q-${q.id}`}
                    value={o.id}
                    checked={selected === o.id}
                    onChange={() => {
                      setSelected(o.id);
                      setError(false);
                    }}
                  />
                  <Med className="choice__text" text={o.text[lang]} />
                </label>
              ))}
            </fieldset>
            <button type="submit" className="btn btn--primary">
              {t.checkMyAnswer}
            </button>
          </form>
        </>
      ) : (
        <>
          <Med as="h2" className="section-title" text={q.prompt[lang]} />
          <section
            className={`card feedback ${correct ? 'feedback--match' : 'feedback--review'}`}
            aria-labelledby={`${id}-fb`}
          >
            <h2 id={`${id}-fb`} ref={feedbackRef} tabIndex={-1} className="section-title with-icon">
              <Icon name={correct ? 'check' : 'info'} />
              {correct ? t.matches : t.reviewTogether}
            </h2>
            {!correct && <p>{t.reviewTogetherHelp}</p>}
            <div>
              <p className="label">{t.yourAnswer}</p>
              <Med as="p" text={chosen?.text[lang] ?? ''} />
            </div>
            <div>
              <p className="label">{t.careTeamSaid}</p>
              <blockquote className="source">
                <Med as="p" text={q.source[lang]} />
              </blockquote>
            </div>
            {!correct && <FlagButton caseId={c.id} q={q} chosenOptionId={answered} />}
          </section>
          <div className="task">
            <Link className="btn btn--primary" to={isLast ? `/p/${c.id}/check/results` : `/p/${c.id}/check/${n + 1}`}>
              {isLast ? t.seeAnswers : t.nextQuestion}
              <Icon name="arrow-right" />
            </Link>
          </div>
        </>
      )}
    </PatientPage>
  );
}
