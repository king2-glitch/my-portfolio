
import Container from "../../components/layout/Container";

function About() {
  return (
    <section id="about" className="border-t border-stone py-20 md:py-28">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">

          {/* Section Label */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-vermilion">
              01 / About Me
            </p>
            <h2 className="mt-4 font-heading text-4xl font-bold md:text-5xl">
              Turning ideas into useful digital experiences.
            </h2>
          </div>

          {/* Introduction */}
          <div className="flex flex-col justify-center gap-5">
            <p className="text-base leading-relaxed text-ink/80 md:text-lg">
              I'm Winston Abes, an aspiring AI-Native Full-Stack Developer
              interested in building practical web applications.
            </p>

            <p className="text-base leading-relaxed text-ink/70">
              My background in mathematics has shaped how I approach
              problems: breaking complex ideas into smaller, logical
              steps. I apply that mindset to learning software
              development and building useful digital solutions.
            </p>

            <p className="text-base leading-relaxed text-ink/70">
              I use modern web technologies and AI-assisted workflows
              to learn, develop, and improve my projects.
            </p>
          </div>

        </div>
      </Container>
    </section>
  );
}

export default About;
