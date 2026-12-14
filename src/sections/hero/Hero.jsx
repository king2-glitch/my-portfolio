
import Container from "../../components/layout/Container";
import Button from "../../components/ui/Button";

function Hero() {
  return (
    <section id="top" className="bg-ivory py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-center gap-6 text-center">

          {/* Profile Image */}
          <div className="h-48 w-48 overflow-hidden rounded-full border-4 border-stone md:h-64 md:w-64">
            <img
              src="/images/profile/profile.png"
              alt="Portrait of Winston Abes"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Availability */}
          <div className="flex items-center gap-2 rounded-full border border-stone px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-green-600" />
            <span className="text-xs font-semibold uppercase tracking-widest text-ink">
              Open to Opportunities
            </span>
          </div>

          {/* Name */}
          <h1 className="font-heading text-4xl font-bold text-ink md:text-6xl">
            Winston Abes
          </h1>

          {/* Professional Headline */}
          <h2 className="font-heading text-2xl text-ink md:text-3xl">
            AI-Native Full-Stack Developer
          </h2>

          {/* Description */}
          <p className="max-w-2xl font-body text-base leading-relaxed text-ink/70 md:text-lg">
            <span className="font-semibold italic text-ink">
              Building practical digital experiences.
            </span>{" "}
            I build web applications using modern technologies and
            AI-assisted development workflows.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href="#projects" variant="primary">
              View Projects ↗
            </Button>

            <Button href="#contact" variant="secondary">
              Contact Me ↗
            </Button>
          </div>

        </div>
      </Container>
    </section>
  );
}

export default Hero;
