
import Container from "../../components/layout/Container";

const experiences = [
  {
    id: 1,
    role: "Full-Stack Developer",
    organization: "Independent Projects",
    period: "Ongoing",
    type: "Personal Development",
    description:
      "Designing and developing practical web applications using React, Node.js, Express.js, and MySQL.",
    achievements: [
      "Developing an inventory management system for small retail businesses.",
      "Practicing frontend and backend integration.",
      "Exploring AI-assisted software development workflows.",
    ],
  },
  {
    id: 2,
    role: "Mathematics Teaching Intern",
    organization: "Teaching Internship",
    period: "2026",
    type: "Academic Experience",
    description:
      "Applying mathematics knowledge and teaching strategies in a classroom environment.",
    achievements: [
      "Preparing instructional materials and lesson plans.",
      "Facilitating classroom learning activities.",
      "Developing communication and problem-solving skills.",
    ],
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-stone py-20 md:py-28"
    >
      <Container>
        {/* Heading */}
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-vermilion">
            04 / Experience
          </p>

          <h2 className="mt-4 font-heading text-4xl font-bold md:text-5xl">
            Learning by building and doing.
          </h2>

          <p className="mt-4 text-base leading-relaxed text-ink/70">
            My development journey, practical projects, and
            professional learning experiences.
          </p>
        </div>

        {/* Experience List */}
        <div className="space-y-12">
          {experiences.map((experience) => (
            <article
              key={experience.id}
              className="grid gap-5 border-t border-stone pt-6 md:grid-cols-[1fr_2fr] md:gap-12"
            >
              {/* Role and Period */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-vermilion">
                  {experience.type}
                </p>

                <h3 className="mt-3 font-heading text-2xl font-bold">
                  {experience.role}
                </h3>

                <p className="mt-2 text-sm text-ink/60">
                  {experience.organization}
                </p>

                <p className="mt-2 text-sm font-medium">
                  {experience.period}
                </p>
              </div>

              {/* Description and Achievements */}
              <div>
                <p className="leading-relaxed text-ink/70">
                  {experience.description}
                </p>

                <ul className="mt-5 space-y-3">
                  {experience.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="flex gap-3 text-sm leading-relaxed text-ink/70"
                    >
                      <span className="text-vermilion">↗</span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Experience;
