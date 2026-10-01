export default function ProjectModal({ activeProject, setActiveProject }) {
  if (!activeProject) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(e) => e.target === e.currentTarget && setActiveProject(null)}
    >
      <article className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button
          className="modal-close"
          aria-label="Close"
          onClick={() => setActiveProject(null)}
          data-hover
        >
          ×
        </button>

        <div className="modal-type">CASE STUDY / {activeProject.type}</div>
        <h2 id="modal-title">{activeProject.name}</h2>
        <p className="modal-desc">{activeProject.description}</p>

        <div className="modal-details-grid">
          {Object.entries(activeProject.details).map(([label, value]) => (
            <div className="modal-detail" key={label}>
              <div className="detail-label">{label}</div>
              <p>{value}</p>
            </div>
          ))}
        </div>

      </article>
    </div>
  );
}
