import Actions, { SmartLink } from "../components/Actions";
import {
  COMMUNITY,
  LEAD_PROJECT,
  MORE_CAR_PHOTOS,
  SOFTWARE,
  TEAMS,
  type Project,
} from "../data/projects";
import "../styles/pages.css";

/** Large photo, a row of smaller ones, then the details. */
function LeadProject({ project }: { project: Project }) {
  const { name, role, period, description, image, action } = project;
  return (
    <article className="jw-lead">
      <img {...image} sizes="(max-width: 1288px) 100vw, 1240px" />
      <div className="jw-more-cars">
        {MORE_CAR_PHOTOS.map(({ href, image }) => (
          <SmartLink key={image.src} href={href} className="jw-car">
            <img
              {...image}
              sizes="(max-width: 1288px) 33vw, 411px"
              loading="lazy"
            />
          </SmartLink>
        ))}
      </div>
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

/** Logo if there is one, name and role, then the story. */
function ProjectRow({ project }: { project: Project }) {
  const { name, role, period, description, image, action } = project;
  return (
    <article className="jw-row">
      {image && <img {...image} loading="lazy" />}
      <div className="jw-row-name">
        <h3>{name}</h3>
        {role && <p className="jw-role">{role}</p>}
        <p className="jw-period">{period}</p>
      </div>
      <div className="jw-row-text">
        <p>{description}</p>
        {action && <Actions actions={[action]} quiet />}
      </div>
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

      <section id="teams">
        <h2>Teams and leagues</h2>
        {TEAMS.map((project) => (
          <ProjectRow key={project.name} project={project} />
        ))}
      </section>

      <section id="software">
        <h2>Software</h2>
        <div className="jw-columns">
          {SOFTWARE.map((project) => (
            <ProjectRow key={project.name} project={project} />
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
