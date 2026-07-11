import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppShell } from './AppShell';
import { HomePage, NotFoundPage, PlaceholderPage } from './pages';

function renderRoute(path = '/') {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <AppShell />,
        children: [
          { index: true, element: <HomePage /> },
          {
            path: 'profile',
            element: (
              <PlaceholderPage
                eyebrow="Your profile"
                title="Profile experience coming in Phase 3"
              />
            ),
          },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
    { initialEntries: [path] },
  );
  render(<RouterProvider router={router} />);
}

describe('AppShell', () => {
  it('provides landmarks, skip navigation, and an active home link', () => {
    renderRoute();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(
      screen.getByRole('navigation', { name: 'Primary navigation' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Skip to main content' }),
    ).toHaveAttribute('href', '#main-content');
    expect(screen.getByRole('link', { name: 'Home' })).toHaveClass(
      'nav-link-active',
    );
  });

  it('navigates to a placeholder route', async () => {
    renderRoute();
    await userEvent.click(screen.getByRole('link', { name: 'Profile' }));
    expect(
      screen.getByRole('heading', {
        name: 'Profile experience coming in Phase 3',
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Profile' })).toHaveClass(
      'nav-link-active',
    );
  });

  it('renders an actionable not-found state', () => {
    renderRoute('/missing');
    expect(
      screen.getByRole('heading', {
        name: 'That page is not part of this look.',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Return home' }),
    ).toBeInTheDocument();
  });
});
