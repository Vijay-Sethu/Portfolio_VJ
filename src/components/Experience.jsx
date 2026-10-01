import { experiences } from '../data';

export default function Experience({ expTrackRef, scrollExperience }) {
  return (
    <>
      <div className="section-divider" />
      <section className="experience section-pad" id="experience">
        <div className="section-container">
          <div className="section-label reveal"><span className="num">02</span> JOURNEY</div>

          <div className="experience-header">
            <div className="section-heading reveal-left">
              <h2>Where I've been<br /><em>making things happen.</em></h2>
            </div>
            <div className="experience-nav reveal-right">
              <button className="exp-nav-btn" onClick={() => scrollExperience(-1)} aria-label="Previous" data-hover>←</button>
              <button className="exp-nav-btn" onClick={() => scrollExperience(1)} aria-label="Next" data-hover>→</button>
            </div>
          </div>
        </div>

        <div className="section-container">
          <div className="experience-track-wrapper reveal">
            <div className="experience-track" ref={expTrackRef}>
              {experiences.map((exp) => (
                <article
                  className={`exp-card ${exp.current ? 'exp-card--current' : ''}`}
                  key={exp.company}
                  data-hover
                  style={{ '--accent': exp.current ? 'var(--teal)' : 'var(--purple)' }}
                >
                  <div className="exp-period">{exp.period}</div>
                  <h3>{exp.company}</h3>
                  <div className="exp-role">{exp.role}</div>
                  <div className="exp-location">📍 {exp.location}</div>
                  <p className="exp-desc">{exp.description}</p>
                  {exp.tech.length > 0 && (
                    <div className="exp-tech">
                      {exp.tech.map((t) => <span key={t}>{t}</span>)}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
