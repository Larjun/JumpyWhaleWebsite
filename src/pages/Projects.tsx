import Actions from "../components/Actions";
import {
  COMMUNITY,
  LEAD_PROJECT,
  SOFTWARE,
  TEAMS,
  type Project,
} from "../data/projects";
import "../styles/pages.css";

/** Large photo with the details below. */
function LeadProject({ project }: { project: Project }) {
  const { name, role, period, description, image, action } = project;
  return (
    <article className="jw-lead">
      <img {...image} sizes="(max-width: 1288px) 100vw, 1240px" />
      <div className="jw-lead-text">
        <div>
          <h2>{name}</h2>
          <p className="jw-role">{role}</p>
          <p className="jw-period">{period}</p>
        </div>
        <div>
          <p>{description}</p>
          {action && <Actions actions={[action]} />}
        </div>
      </div>
    </article>
  );
}

/** Logo, name and role, then the story. */
function ProjectRow({ project }: { project: Project }) {
  const { name, role, period, description, image, action } = project;
  return (
    <article className="jw-row">
      <img {...image} loading="lazy" />
      <div>
        <h3>{name}</h3>
        <p className="jw-role">{role}</p>
        <p className="jw-period">{period}</p>
      </div>
      <div className="jw-row-text">
        <p>{description}</p>
        {action && <Actions actions={[action]} />}
      </div>
    </article>
  );
}

function SoftwareProject({ project }: { project: Project }) {
  const { name, period, description, image, action } = project;
  return (
    <article>
      <img {...image} sizes="(max-width: 900px) 100vw, 600px" loading="lazy" />
      <h3>{name}</h3>
      <p className="jw-period">{period}</p>
      <p>{description}</p>
      {action && <Actions actions={[action]} />}
    </article>
  );
}

export default function Projects() {
  return (
    <div className="jw-wrap jw-page">
      <h1>Projects</h1>
      <p className="jw-intro">
        The people I race with, the cars I&apos;ve painted for them, and a few
        things I built along the way.
      </p>

      <LeadProject project={LEAD_PROJECT} />

      <section>
        <h2>Teams and leagues</h2>
        {TEAMS.map((project) => (
          <ProjectRow key={project.name} project={project} />
        ))}
      </section>

      <section>
        <h2>Software</h2>
        <div className="jw-software">
          {SOFTWARE.map((project) => (
            <SoftwareProject key={project.name} project={project} />
          ))}
        </div>
      </section>

      <section>
        <h2>Content and community</h2>
        {COMMUNITY.map((project) => (
          <ProjectRow key={project.name} project={project} />
        ))}
      </section>
    </div>
  );
}
