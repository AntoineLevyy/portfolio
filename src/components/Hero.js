import { socialLinks } from '../data/social';
import { cities } from '../data/cities';
import CityBackground from './CityBackground';
import CityNavigation from './CityNavigation';
import CityAvatar from './CityAvatar';

function Hero({ activeIndex, cycleKey, onSelectCity, reducedMotion }) {
  const activeCity = cities[activeIndex];

  return (
    <section
      id="top"
      className="hero"
      aria-label={`Introduction, with ${activeCity.name} in the background`}
    >
      <CityBackground activeIndex={activeIndex} reducedMotion={reducedMotion} />

      <div className="hero-content">
        <div className="hero-intro">
          <div className="hero-id">
            <p className="hero-name">
              Antoine Levy
              <span className="hero-place">San Francisco, by way of Paris and London</span>
            </p>
          </div>

          <h1 className="hero-headline">Founder, product and GTM generalist building AI applications</h1>

          <div className="hero-foot">
            <p className="hero-description">
              I spend my time building AI applications, building and running GTM plays, and
              learning as much as possible from others.
            </p>

            <ul className="hero-social" id="contact">
              {socialLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <CityAvatar activeIndex={activeIndex} />

      <div className="hero-footer">
        <CityNavigation
          activeIndex={activeIndex}
          cycleKey={cycleKey}
          onSelect={onSelectCity}
          reducedMotion={reducedMotion}
        />
      </div>
    </section>
  );
}

export default Hero;
