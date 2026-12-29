export default function About() {
  const valueItems = [
    { num: '01', title: 'BUILD', text: 'Turning ideas into working products', accent: '--teal' },
    { num: '02', title: 'SOLVE', text: 'Breaking complex problems into simple solutions', accent: '--purple' },
    { num: '03', title: 'EXPLORE', text: 'Continuously learning modern technologies', accent: '--coral' },
  ];

  const stats = [
    { value: '7+', label: 'Years Experience' },
    { value: '12+', label: 'Projects Shipped' },
    { value: '10+', label: 'Technologies' },
    { value: '100%', label: 'Curiosity' },
  ];

  return (
    <>
      <div className="section-divider" />
      <section className="about section-pad" id="about">
        <div className="section-container">
          <div className="section-label reveal"><span className="num">01</span> ABOUT</div>

          <div className="section-heading reveal-left">
            <h2>Building with clarity<br />and <em>intent.</em></h2>
            <p>I'm a Software Developer who enjoys turning complex problems into simple, intuitive digital experiences.</p>
          </div>

          <div className="about-grid" style={{ marginTop: 48 }}>
            <div className="about-text reveal-left">
              <p>Over the years, I've worked across front-end development, web applications, UI implementation, API integration and backend systems.</p>
              <p>I enjoy understanding how a product works as a whole — not just how it looks on screen.</p>
            </div>

            <div className="about-values stagger-container">
              {valueItems.map(({ num, title, text, accent }) => (
                <div className="value-card" key={title} data-hover style={{ '--accent-color': `var(${accent})` }}>
                  <div className="value-num">{num}</div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="stats-bar reveal-scale" style={{ marginTop: 60 }}>
            {stats.map(({ value, label }) => (
              <div className="stat-item" key={label}>
                <span className="stat-value">{value}</span>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
