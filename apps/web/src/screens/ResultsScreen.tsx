import type { DischargeCase, TeachBackQuestion } from '@claro/shared';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon, type IconName } from '../components/Icon';
import { Med } from '../components/Med';
import { PatientPage } from '../components/PatientPage';
import { useT } from '../lib/useCase';
import { FlagButton, useIsFlagged } from './TeachBackScreen';

function Group({ id, icon, title, empty, children }: { id: string; icon: IconName; title: string; empty?: string; children: ReactNode[] }) {
  return (
    <section className="card" aria-labelledby={`res-${id}`}>
      <h2 id={`res-${id}`} className="section-title with-icon">
        <Icon name={icon} />
        {title}
      </h2>
      {children.length ? <ul className="result-list">{children}</ul> : <p className="support">{empty}</p>}
    </section>
  );
}

export function ResultsScreen({ c }: { c: DischargeCase }) {
  const { t, lang, progress } = useT();
  const isFlagged = useIsFlagged(c.id);
  const { answers } = progress(c.id);
  const last = c.teachBack.length;

  const understood: TeachBackQuestion[] = [];
  const flagged: TeachBackQuestion[] = [];
  const toReview: TeachBackQuestion[] = [];
  const unanswered: [TeachBackQuestion, number][] = [];
  c.teachBack.forEach((q, i) => {
    const a = answers[q.id];
    if (isFlagged(q.id)) flagged.push(q);
    else if (!a) unanswered.push([q, i + 1]);
    else if (a === q.correctOptionId) understood.push(q);
    else toReview.push(q);
  });

  return (
    <PatientPage
      c={c}
      step={3}
      screen="results"
      title={t.yourAnswers}
      pageKey="results"
      back={`/p/${c.id}/check/${last}`}
    >
      <p className="support">{t.resultsHelp}</p>
      <Group id="understood" icon="check" title={t.understood} empty={t.noneYet}>
        {understood.map((q) => (
          <li key={q.id}>
            <Med text={q.prompt[lang]} />
          </li>
        ))}
      </Group>
      <Group id="flagged" icon="bell" title={t.flaggedList} empty={t.noneYet}>
        {flagged.map((q) => (
          <li key={q.id}>
            <Med text={q.prompt[lang]} />
          </li>
        ))}
      </Group>
      {toReview.length > 0 && (
        <Group id="review" icon="info" title={t.toReview}>
          {toReview.map((q) => (
            <li key={q.id} className="stack">
              <Med as="p" className="label" text={q.prompt[lang]} />
              <p className="support">{t.careTeamSaid}</p>
              <blockquote className="source">
                <Med as="p" text={q.source[lang]} />
              </blockquote>
              <FlagButton caseId={c.id} q={q} chosenOptionId={answers[q.id]!} />
            </li>
          ))}
        </Group>
      )}
      {unanswered.length > 0 && (
        <Group id="unanswered" icon="help" title={t.notAnswered}>
          {unanswered.map(([q, n]) => (
            <li key={q.id} className="stack">
              <Med as="p" text={q.prompt[lang]} />
              <Link className="text-link" to={`/p/${c.id}/check/${n}`}>
                {t.answerThis}
              </Link>
            </li>
          ))}
        </Group>
      )}
      <div className="task">
        <Link className="btn btn--primary" to={`/p/${c.id}/reminders`}>
          {t.goToReminders}
          <Icon name="arrow-right" />
        </Link>
      </div>
    </PatientPage>
  );
}
