import { profile } from '../data';

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-shell">
        <div className="footer-main">
          <div className="footer-callout reveal-scale">
            <span className="footer-eyebrow">CONTACT <span> / </span> 01</span>
            <h2>Have a project in mind?<br /><em>Let's build something meaningful.</em></h2>
            <p>I partner with teams to create thoughtful digital experiences. Tell me what you are working on.</p>
            <div className="footer-actions">
              <a className="btn btn--primary" href={`mailto:${profile.email}`} data-hover>
                Start a conversation <span className="arrow">↗</span>
              </a>
              <a className="btn btn--outline" href={profile.resume} download="VIJAY_S_FullStack_Developer_resume.pdf" data-hover>
                Download resume <span className="arrow">↓</span>
              </a>
            </div>
          </div>

          <nav className="footer-connect" aria-label="Contact links">
            <span className="footer-label">GET IN TOUCH</span>
            <a href={`mailto:${profile.email}`} data-hover>{profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" data-hover>LinkedIn <span>↗</span></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" data-hover>GitHub <span>↗</span></a>
          </nav>
        </div>

        <div className="footer-bottom">
          <a className="footer-brand" href="#home">VIJAY SETHU <span>/ SOFTWARE DEVELOPER</span></a>
          <span className="footer-note">Thoughtful products, built with intent.</span>
          <span className="footer-copyright">© {new Date().getFullYear()} Vijay Sethu</span>
        </div>
      </div>
    </footer>
  );
}
