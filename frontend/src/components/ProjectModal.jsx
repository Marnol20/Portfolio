import { useEffect, useState } from 'react';

export default function ProjectModal({ project, initialScreenIndex = 0, onClose }) {
  const [activeIndex, setActiveIndex] = useState(initialScreenIndex);

  useEffect(() => {
    setActiveIndex(initialScreenIndex);
  }, [project, initialScreenIndex]);

  useEffect(() => {
    if (!project) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const screensList = project.modalScreens || project.gallery;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (screensList && screensList.length > 1) {
        if (event.key === 'ArrowRight') {
          setActiveIndex((idx) => (idx + 1) % screensList.length);
        } else if (event.key === 'ArrowLeft') {
          setActiveIndex((idx) => (idx - 1 + screensList.length) % screensList.length);
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const screens = project.modalScreens
    ? project.modalScreens
    : project.gallery
      ? project.gallery
      : project.image
        ? [{ src: project.image, label: project.caption || 'Platform Preview' }]
        : [];

  const activeScreen = screens[activeIndex] || screens[0] || null;

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="project-modal">
        <div className="project-modal-header">
          <div className="project-modal-meta">
            <span>{project.number} / {project.label}</span>
            {project.status && <strong>{project.status}</strong>}
          </div>
          <button
            type="button"
            className="project-modal-close"
            onClick={onClose}
            aria-label="Close project preview"
          >
            ✕
          </button>
        </div>

        <div className="project-modal-body">
          <div className="project-modal-stage">
            {activeScreen ? (
              <div className={`project-modal-frame ${project.gallery ? 'is-mobile-screen' : ''}`}>
                <img
                  src={activeScreen.src}
                  alt={`${project.title} — ${activeScreen.label}`}
                />
              </div>
            ) : (
              <div className="project-modal-concept">
                <span>{project.concept ? 'CONCEPT / EXPLORATION' : project.label}</span>
                <strong>{project.title}</strong>
                {project.concept ? (
                  <div className="concept-topics">
                    <span>Tasks</span>
                    <span>Schedules</span>
                    <span>Deadlines</span>
                    <span>AI assistance</span>
                  </div>
                ) : (
                  <i className="project-modal-divider" aria-hidden="true" />
                )}
              </div>
            )}

            {screens.length > 1 && (
              <div className="project-modal-tabs" role="tablist" aria-label="Project screens">
                {screens.map((screen, idx) => (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    className={`project-modal-tab ${idx === activeIndex ? 'is-active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                    key={screen.label}
                  >
                    {screen.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="project-modal-details">
            <h3 id="project-modal-title">{project.title}</h3>
            <p className="project-modal-desc">{project.description}</p>

            {project.highlights && project.highlights.length > 0 && (
              <div className="project-modal-highlights">
                <span className="project-modal-subhead">KEY FEATURES</span>
                <ul>
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="project-modal-stack">
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-modal-actions">
              {project.live && (
                <a
                  className="button primary"
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo <span aria-hidden="true">↗</span>
                </a>
              )}
              {project.github && (
                <a
                  className={`button ${project.live ? 'secondary' : 'primary'}`}
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              )}
              <button type="button" className="button secondary" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
