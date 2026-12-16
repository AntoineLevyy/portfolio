import { currentProjects, archiveProjects } from '../data/projects';

// Fields still marked as placeholders in data/projects.js are left off the page.
const filled = (project, field) =>
  !(project.placeholderFields || []).includes(field) && project[field];

const domain = (href) => {
  try {
    return new URL(href).hostname.replace(/^www\./, '');
  } catch {
    return href;
  }
};

function ProjectRow({ project }) {
  const external = project.href.startsWith('http');
  const meta = [project.role, filled(project, 'category')].filter(Boolean).join(' · ');
  const achievement = filled(project, 'achievement');
  const learning = filled(project, 'learning');

  return (
    <li>
      <a
        className="project-row"
        href={project.href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        <span className="project-head">
          <span className="project-title">{project.title}</span>
          <span className="project-meta">{meta}</span>
        </span>
        <span className="project-body">
          <span className="project-description">{project.description}</span>
          {(achievement || learning) && (
            <span className="project-notes">
              {achievement && (
                <span className="project-note">
                  <span className="project-note-label">Result</span>
                  {achievement}
                </span>
              )}
              {learning && (
                <span className="project-note">
                  <span className="project-note-label">Lesson</span>
                  {learning}
                </span>
              )}
            </span>
          )}
          <span className="project-link">{project.linkLabel || domain(project.href)}</span>
        </span>
      </a>
    </li>
  );
}

function Work() {
  return (
    <section id="work" className="work" aria-labelledby="work-heading">
      <div className="work-inner">
        <h2 className="work-title" id="work-heading">
          What I am building, and what I built before
        </h2>

        <div className="ledger">
          <div className="ledger-row">
            <p className="ledger-label">Now</p>
            <ul className="ledger-body project-list">
              {currentProjects.map((project) => (
                <ProjectRow key={project.id} project={project} />
              ))}
            </ul>
          </div>
          <div className="ledger-row">
            <p className="ledger-label">Before</p>
            <ul className="ledger-body project-list">
              {archiveProjects.map((project) => (
                <ProjectRow key={project.id} project={project} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Work;
