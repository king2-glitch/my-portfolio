
import Container from "../../components/layout/Container";

const skillGroups = [
  {
    title: "Frontend Development",
    number: "01",
    skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    number: "02",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    number: "03",
    skills: ["MySQL", "SQL"],
  },
  {
    title: "Tools & Workflow",
    number: "04",
    skills: ["Git", "GitHub", "AI-assisted Development"],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-stone py-20 md:py-28"
    >
      <Container>
        {/* Section Heading */}
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-vermilion">
            02 / Technical Skills
          </p>

          <h2 className="mt-4 font-heading text-4xl font-bold md:text-5xl">
            Tools I use to build digital products.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-ink/70">
            Technologies and tools I'm developing experience with
            through learning and practical projects.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.number}
              className="border-t border-stone py-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-heading text-xl font-semibold">
                  {group.title}
                </h3>

                <span className="text-sm text-vermilion">
                  {group.number}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-stone px-4 py-2 text-sm text-ink/80 transition-colors hover:border-vermilion hover:text-vermilion"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Skills;
