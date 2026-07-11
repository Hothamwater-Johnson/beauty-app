import { createHashRouter } from 'react-router-dom';
import { AppShell } from './AppShell';
import { HomePage, NotFoundPage, PlaceholderPage } from './pages';

export const router = createHashRouter([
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
      {
        path: 'preferences',
        element: (
          <PlaceholderPage
            eyebrow="Your preferences"
            title="Preference controls coming in Phase 4"
          />
        ),
      },
      {
        path: 'looks',
        element: (
          <PlaceholderPage
            eyebrow="Choose a look"
            title="Everyday and Night Out looks coming in Phase 4"
          />
        ),
      },
      {
        path: 'recommendations',
        element: (
          <PlaceholderPage
            eyebrow="Your matches"
            title="Explainable recommendations coming in Phase 6"
          />
        ),
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
