import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';
import { AppStateProvider } from '../lib/state';

export function renderAt(path: string) {
  const user = userEvent.setup();
  const utils = render(
    <AppStateProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </AppStateProvider>,
  );
  return { user, ...utils };
}

export function readFlags(): any[] {
  return JSON.parse(localStorage.getItem('claro.flags') ?? '[]');
}
