
function ProjectCard({ project }) {
  return (
    <article className="group">
      {/* Project Image */}
      <div className="aspect-video overflow-hidden rounded-2xl border border-stone bg-white p-3">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className="h-full w-full rounded-xl object-contain"
        />
      </div>

      {/* Project Details */}
      <div className="mt-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-vermilion">
            {project.category}
          </p>

          <span className="inline-flex items-center gap-2 rounded-full border border-vermilion/30 bg-vermilion/10 px-3 py-1.5 text-xs font-semibold text-vermilion">
            <span className="h-2 w-2 rounded-full bg-vermilion" />
            {project.status}
          </span>
        </div>

        <h3 className="mt-3 font-heading text-2xl font-bold">
          {project.title}
        </h3>

        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/70">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="border border-stone px-3 py-1.5 text-xs"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
