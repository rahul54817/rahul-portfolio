import { useState } from "react";
import ScrollAnimation from "react-animate-on-scroll";
import githubIcon from "../../assets/github.svg";
import externalLink from "../../assets/external-link.svg";
import { Gallery } from "./Gallery";
import { Category, ProjectItem, projects } from "./projects";
import { Container } from "./styles";

type Filter = "All" | Category;

const featuredProjects = projects.filter((project) => project.featured);
const otherProjects = projects.filter((project) => !project.featured);
const categories = Array.from(new Set(otherProjects.map((project) => project.category)));
const filters: Filter[] = ["All", ...categories];

export function Project() {
  const [filter, setFilter] = useState<Filter>("All");

  const visibleProjects = otherProjects.filter(
    (project) => filter === "All" || project.category === filter
  );

  return (
    <Container id="project">
      <h2>My Projects</h2>

      <div className="featured-list">
        {featuredProjects.map((project) => (
          <ScrollAnimation animateIn="fadeInUp" animateOnce key={project.title}>
            <article className="project featured">
              <Gallery title={project.title} images={project.images} />
              <ProjectDetails project={project} />
            </article>
          </ScrollAnimation>
        ))}
      </div>

      <div className="more-projects">
        <h3>More projects</h3>
        {/* Filters only help when there is more than one category */}
        {categories.length > 1 && (
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map((name) => (
              <button
                type="button"
                key={name}
                className={name === filter ? "active" : ""}
                aria-pressed={name === filter}
                onClick={() => setFilter(name)}
              >
                {name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="projects">
        {visibleProjects.map((project) => (
          <article className="project" key={project.title}>
            {project.images.length > 0 && (
              <Gallery title={project.title} images={project.images} />
            )}
            <ProjectDetails project={project} />
          </article>
        ))}
      </div>
    </Container>
  );
}

function ProjectDetails({ project }: { project: ProjectItem }) {
  return (
    <div className="details">
      <span className="category">{project.category}</span>
      <h4>{project.title}</h4>
      <p>{project.description}</p>

      <ul className="tech-list">
        {project.tech.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>

      <div className="project-links">
        <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`}>
          <img src={githubIcon} alt="" /> GitHub
        </a>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`}>
            <img src={externalLink} alt="" /> Live demo
          </a>
        )}
      </div>
    </div>
  );
}
