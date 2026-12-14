
import Container from "../../components/layout/Container";
import ProjectCard from "./ProjectCard";
import projects from "../../data/projects";

function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-stone py-20 md:py-28"
    >
      <Container>
        {/* Heading */}
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-vermilion">
            03 / Selected Work
          </p>

          <h2 className="mt-4 font-heading text-4xl font-bold md:text-5xl">
            Projects built to solve practical problems.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-ink/70">
            A collection of projects that demonstrate my approach
            to software development and problem-solving.
          </p>
        </div>

        {/* Project Collection */}
        <div className="grid gap-12 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Projects;
