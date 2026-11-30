import type { DischargeCase } from '@claro/shared';
import type { ComponentType } from 'react';
import { Route, Routes } from 'react-router-dom';
import { IconSprite } from './components/Icon';
import { useCaseParam } from './lib/useCase';
import { ClinicScreen } from './screens/ClinicScreen';
import { Home } from './screens/Home';
import { LanguageScreen } from './screens/LanguageScreen';
import { RemindersScreen } from './screens/RemindersScreen';
import { ResultsScreen } from './screens/ResultsScreen';
import { SummaryScreen } from './screens/SummaryScreen';
import { TeachBackScreen } from './screens/TeachBackScreen';
import { Unavailable } from './screens/Unavailable';

function withCase(Screen: ComponentType<{ c: DischargeCase }>) {
  return function CaseRoute() {
    const c = useCaseParam();
    return c ? <Screen c={c} /> : <Unavailable />;
  };
}

const Language = withCase(LanguageScreen);
const Summary = withCase(SummaryScreen);
const TeachBack = withCase(TeachBackScreen);
const Results = withCase(ResultsScreen);
const Reminders = withCase(RemindersScreen);

export function AppRoutes() {
  return (
    <>
      <IconSprite />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/p/:caseId" element={<Language />} />
        <Route path="/p/:caseId/summary" element={<Summary />} />
        <Route path="/p/:caseId/check/results" element={<Results />} />
        <Route path="/p/:caseId/check/:n" element={<TeachBack />} />
        <Route path="/p/:caseId/reminders" element={<Reminders />} />
        <Route path="/clinic" element={<ClinicScreen />} />
        <Route path="*" element={<Unavailable />} />
      </Routes>
    </>
  );
}
