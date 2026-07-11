import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <div className="page home-page">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Makeup that makes sense for you</p>
          <h1 id="hero-title">
            A more personal way to find your beauty matches.
          </h1>
          <p className="lede">
            Beauty Match will pair your undertone, skin profile, preferences,
            and chosen look with clear, curated recommendations.
          </p>
          <Link className="button" to="/profile">
            Explore your profile
          </Link>
        </div>
        <div className="hero-card" aria-label="How Beauty Match works">
          <span className="step-number">01</span>
          <p className="card-kicker">Your profile</p>
          <p className="card-title">
            Start with what makes your skin and style unique.
          </p>
          <div className="swatches" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
      </section>
      <section className="principles" aria-labelledby="principles-title">
        <div>
          <p className="eyebrow">The Beauty Match promise</p>
          <h2 id="principles-title">
            Useful guidance. No guesswork hidden from you.
          </h2>
        </div>
        <ul className="principle-list">
          <li>
            <strong>Personal</strong>
            <span>Edit every profile detail that shapes your matches.</span>
          </li>
          <li>
            <strong>Transparent</strong>
            <span>See why each product was chosen.</span>
          </li>
          <li>
            <strong>Respectful</strong>
            <span>Keep your profile on your own device.</span>
          </li>
        </ul>
      </section>
    </div>
  );
}

interface PlaceholderPageProps {
  eyebrow: string;
  title: string;
}

export function PlaceholderPage({ eyebrow, title }: PlaceholderPageProps) {
  return (
    <div className="page narrow-page">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="lede">
        This foundation is ready. The guided experience will arrive in its
        planned phase.
      </p>
      <Link className="text-link" to="/">
        Return home
      </Link>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="page narrow-page">
      <p className="eyebrow">404</p>
      <h1>That page is not part of this look.</h1>
      <p className="lede">
        The address may have changed, or the page may not exist yet.
      </p>
      <Link className="button" to="/">
        Return home
      </Link>
    </div>
  );
}
