import { skills } from '../data';

export default function Skills({ skillCategories }) {
  return (
    <>
      <div className="section-divider" />
      <section className="skills-section section-pad" id="skills">
        <div className="section-container">
          <div className="section-label reveal"><span className="num">03</span> TOOLKIT</div>

          <div className="section-heading reveal-left">
            <h2>The engineering stack behind<br /><em>every seamless experience.</em></h2>
          </div>

          <div className="skills-grid stagger-container" style={{ marginTop: 48 }}>
            {skillCategories.map((cat, idx) => (
              <div className={`skill-cluster skill-cluster--${cat.cls}`} key={cat.key} data-hover>
                <div className="cluster-header">
                  <div className="cluster-badge">
                    <div className="cluster-icon">{cat.icon}</div>
                    <span className="cluster-num">{`0${idx + 1} // DOMAIN`}</span>
                  </div>
                  <span className="cluster-tag">{cat.tag}</span>
                </div>
                <h3 className="cluster-title">{cat.label}</h3>
                <p className="cluster-desc">{cat.desc}</p>
                <div className="skill-nodes">
                  {skills[cat.key].map((skill) => (
                    <div className="skill-node" key={skill} data-hover>
                      <span className="node-dot" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
