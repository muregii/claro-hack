import { getCase, type DischargeCase } from '@claro/shared';
import { useParams } from 'react-router-dom';
import { STRINGS } from './i18n';
import { useAppState } from './state';

export function useCaseParam(): DischargeCase | undefined {
  return getCase(useParams().caseId);
}

export function useT() {
  const state = useAppState();
  return { ...state, t: STRINGS[state.lang] };
}
