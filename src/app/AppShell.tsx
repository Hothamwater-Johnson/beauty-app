import { NavLink, Outlet } from 'react-router-dom';

const navigation = [
  { to: '/', label: 'Home', end: true },
  { to: '/profile', label: 'Profile' },
  { to: '/preferences', label: 'Preferences' },
  { to: '/looks', label: 'Looks' },
  { to: '/recommendations', label: 'Matches' },
];

export function AppShell() {
  return (
    <div className="site-frame">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <NavLink className="wordmark" to="/" aria-label="Beauty Match home">
            <span className="wordmark-mark" aria-hidden="true">
              BM
            </span>
            <span>Beauty Match</span>
          </NavLink>
          <nav aria-label="Primary navigation">
            <ul className="nav-list">
              {navigation.map(({ to, label, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    className={({ isActive }) =>
                      isActive ? 'nav-link nav-link-active' : 'nav-link'
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>Thoughtful beauty recommendations, shaped around you.</p>
        <p className="footer-note">
          Your beauty profile will stay on this device.
        </p>
      </footer>
    </div>
  );
}
