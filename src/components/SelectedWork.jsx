export default function SelectedWork({
  projects,
  projectCategories,
  selectedCategory,
  setSelectedCategory,
  projectSearch,
  setProjectSearch,
  viewMode,
  setViewMode,
  filteredProjects,
  currentStudioProject,
  setSelectedStudioId,
  setActiveProject,
}) {
  return (
    <>
      <div className="section-divider" />
      <section className="projects-section section-pad" id="work">
        <div className="section-container">
          <div className="section-label reveal"><span className="num">04</span> SELECTED WORK</div>

          <div className="work-header-row reveal-left">
            <div className="section-heading">
              <h2>Engineered with purpose.<br /><em>Built for scale &amp; impact.</em></h2>
              <p>An interactive studio showcase of enterprise web applications, real-time dispatch systems, and brand platforms.</p>
            </div>

            {/* View Switcher & Project Counter */}
            <div className="work-controls-top">
              <span className="project-counter-badge">
                <span className="counter-pulse" />
                {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'} Active
              </span>

              <div className="view-mode-toggle" role="group" aria-label="View layout switcher">
                <button
                  className={`view-btn ${viewMode === 'studio' ? 'active' : ''}`}
                  onClick={() => setViewMode('studio')}
                  data-hover
                  title="Interactive Studio Console"
                >
                  <span className="btn-icon">🎛️</span> Studio Console
                </button>
                <button
                  className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                  data-hover
                  title="Bento Matrix Grid"
                >
                  <span className="btn-icon">▦</span> Bento Grid
                </button>
              </div>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="work-filter-bar">
            <div className="category-pills">
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  className={`cat-pill ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                  data-hover
                >
                  {cat}
                  <span className="cat-count">
                    {cat === 'ALL'
                      ? projects.length
                      : projects.filter((p) => p.category === cat).length}
                  </span>
                </button>
              ))}
            </div>

            <div className="work-search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Filter by project or keyword..."
                value={projectSearch}
                onChange={(e) => setProjectSearch(e.target.value)}
                className="work-search-input"
              />
              {projectSearch && (
                <button
                  className="search-clear-btn"
                  onClick={() => setProjectSearch('')}
                  data-hover
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* ── Condition: No Results ── */}
          {filteredProjects.length === 0 ? (
            <div className="work-empty-state">
              <div className="empty-icon">🪐</div>
              <h3>No matching projects found</h3>
              <p>Try searching for a different keyword or switch to "ALL" categories.</p>
              <button
                className="btn btn--outline"
                onClick={() => {
                  setSelectedCategory('ALL');
                  setProjectSearch('');
                }}
                data-hover
              >
                Reset Filters ↺
              </button>
            </div>
          ) : viewMode === 'studio' ? (
            /* ── VIEW MODE 1: INTERACTIVE STUDIO CONSOLE ── */
            <div className="project-studio">
              {/* Left: Project Directory Navigator Rail */}
              <div className="studio-nav-rail">
                <div className="rail-header">
                  <span className="rail-label">PROJECT INDEX ({filteredProjects.length})</span>
                  <span className="rail-hint">CLICK TO PREVIEW</span>
                </div>

                <div className="rail-cards-list">
                  {filteredProjects.map((p, idx) => {
                    const isSelected = currentStudioProject.id === p.id;
                    return (
                      <div
                        key={p.id}
                        className={`studio-rail-card studio-rail-card--${p.accent} ${isSelected ? 'active' : ''}`}
                        onClick={() => setSelectedStudioId(p.id)}
                        data-hover
                        style={{
                          '--card-accent': p.accent === 'violet' ? 'var(--purple)' : p.accent === 'orange' ? 'var(--amber)' : 'var(--teal)'
                        }}
                      >
                        <div className="rail-card-top">
                          <span className="rail-idx">0{idx + 1}</span>
                          <span className="rail-status-tag">
                            <span className="status-dot" />
                            {p.status || 'Active'}
                          </span>
                          <span className="rail-year">{p.year}</span>
                        </div>

                        <h4 className="rail-title">{p.name}</h4>
                        <p className="rail-type">{p.type}</p>

                        {isSelected && <div className="rail-active-laser" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right: Holographic Interactive Preview Screen */}
              <div className="studio-stage">
                <div className="studio-terminal-frame">
                  {/* Terminal Window Chrome */}
                  <div className="terminal-header">
                    <div className="terminal-controls">
                      <span className="t-dot t-red" />
                      <span className="t-dot t-amber" />
                      <span className="t-dot t-green" />
                    </div>
                    <div className="terminal-url">
                      <span className="url-lock">🔒</span>
                      {currentStudioProject.website ? (
                        <a
                          href={currentStudioProject.website}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {currentStudioProject.website}
                        </a>
                      ) : (
                        <span>{currentStudioProject.id}.platform.internal</span>
                      )}
                    </div>
                    <div className="terminal-badge">
                      <span className="terminal-year">{currentStudioProject.year}</span>
                      <span className="terminal-cat">{currentStudioProject.category}</span>
                    </div>
                  </div>

                  {/* Project Image Showcase Screen */}
                  <div className={`terminal-canvas terminal-canvas--${currentStudioProject.accent}`}>
                    <div className="project-showcase-screen">
                      {currentStudioProject.image ? (
                        <img
                          src={currentStudioProject.image}
                          alt={currentStudioProject.name}
                          className="project-preview-img"
                        />
                      ) : (
                        <div className="project-image-placeholder">
                          <div className="placeholder-brand-orb">
                            <span className="placeholder-icon">
                              {currentStudioProject.accent === 'cyan' ? '💧' : currentStudioProject.accent === 'violet' ? '📊' : '🎨'}
                            </span>
                          </div>
                          <div className="placeholder-info">
                            <h4>{currentStudioProject.name}</h4>
                            <p>Project Preview &amp; Screenshot Showcase</p>
                            <span className="placeholder-tag">{currentStudioProject.type}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Studio Project Details Footer */}
                  <div className="studio-details-bar">
                    <div className="studio-meta-col">
                      <span className="studio-proj-type">{currentStudioProject.type}</span>
                      <h3 className="studio-proj-title">{currentStudioProject.name}</h3>
                      <p className="studio-proj-desc">{currentStudioProject.description}</p>

                      {/* Project Highlights / Metrics */}
                      {currentStudioProject.metrics && (
                        <div className="studio-metrics-chips">
                          {currentStudioProject.metrics.map((m) => (
                            <span key={m} className="metric-chip">
                              <span className="chip-sparkle">✦</span>
                              {m}
                            </span>
                          ))}
                        </div>
                      )}

                    </div>

                    <div className="studio-actions-col">
                      <button
                        className="btn btn--primary"
                        onClick={() => setActiveProject(currentStudioProject)}
                        data-hover
                      >
                        Explore Full Case Study <span className="arrow">↗</span>
                      </button>
                      {currentStudioProject.github && (
                        <a
                          className="btn btn--outline"
                          href={currentStudioProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-hover
                        >
                          GitHub Source <span className="arrow">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ── VIEW MODE 2: BENTO MATRIX GRID (SCALABLE TO 50+ PROJECTS) ── */
            <div className="projects-matrix-grid">
              {filteredProjects.map((project, index) => (
                <article
                  className={`matrix-card matrix-card--${project.accent}`}
                  key={project.name}
                  data-hover
                >
                  <div className="matrix-card-header">
                    <div className="matrix-card-num">0{index + 1}</div>
                    <div className="matrix-card-tags">
                      <span className="matrix-cat-tag">{project.category || project.type}</span>
                      <span className="matrix-year-tag">{project.year}</span>
                    </div>
                  </div>

                  <div className="matrix-card-image-wrap">
                    {project.image ? (
                      <img src={project.image} alt={project.name} className="matrix-card-img" />
                    ) : (
                      <div className="matrix-img-placeholder">
                        <span className="matrix-placeholder-icon">
                          {project.accent === 'cyan' ? '💧' : project.accent === 'violet' ? '📊' : '🎨'}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="matrix-card-body">
                    <h3 className="matrix-title">{project.name}</h3>
                    <p className="matrix-type-sub">{project.type}</p>
                    <p className="matrix-desc">{project.description}</p>

                    {project.metrics && (
                      <div className="matrix-metrics-row">
                        {project.metrics.map((m) => (
                          <span key={m} className="matrix-metric-pill">✦ {m}</span>
                        ))}
                      </div>
                    )}

                  </div>

                  <div className="matrix-card-actions">
                    <button
                      className="project-link"
                      onClick={() => setActiveProject(project)}
                      data-hover
                    >
                      Deep Dive Case Study <span className="link-arrow">↗</span>
                    </button>
                    {project.github && (
                      <a
                        className="project-link project-link-gh"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-hover
                      >
                        GitHub <span className="link-arrow">↗</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
