import { thinking } from '../data';

export default function Approach() {
  return (
    <>
      <div className="section-divider" />
      <section className="approach-section section-pad">
        <div className="section-container">
          <div className="section-label reveal"><span className="num">05</span> APPROACH</div>

          <div className="section-heading reveal-left">
            <h2>Good work starts<br /><em>before the code.</em></h2>
          </div>

          <div className="approach-grid stagger-container">
            {thinking.map(([number, title, text]) => (
              <div className="approach-card" key={number} data-hover>
                <div className="approach-num">{number}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
