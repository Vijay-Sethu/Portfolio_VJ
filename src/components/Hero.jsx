import { profile } from '../data';

export default function Hero({ scrambleText }) {
  return (
    <section className="hero" id="home">
      <div className="hero-content reveal">
        <div className="hero-badge">
          <span className="badge-dot" />
          Hello, I am Vijay
        </div>

        <h1>
          I Build Things<br />
          For The <span className="text-gradient">Web</span>.
        </h1>

        <div className="hero-scramble-line" aria-label="Software Developer">
          {scrambleText}
        </div>

        <p className="hero-description">
          A Web Developer building the Web Applications that lead to the success of the overall product.
        </p>

        <div className="hero-actions">
          <a className="btn btn--primary" href="#work" data-hover>
            Explore my work <span className="arrow">↗</span>
          </a>
          <a className="btn btn--outline" href="#contact" data-hover>
            Let's connect <span className="arrow">↗</span>
          </a>
        </div>

        <div className="hero-socials">
          <a href={profile.github} data-hover aria-label="GitHub" title="GitHub">GH</a>
          <a href={profile.linkedin} data-hover aria-label="LinkedIn" title="LinkedIn">in</a>
          <a href={`mailto:${profile.email}`} data-hover aria-label="Email" title="Email">@</a>
          <a href={profile.resume} data-hover aria-label="Resume" title="Resume">↓</a>
        </div>
      </div>

      <div className="hero-visual reveal-scale">
        <div className="portrait-orb">
          <div className="orb-ring" />
          <div className="orb-ring-outer" />
          <div className="orb-glow" />
          <div className="portrait-frame">
            <img src="/profile.jpg" alt="Vijay Kumar" />
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <span className="scroll-line" />
      </div>
    </section>
  );
}
