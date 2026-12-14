
import Container from "../../components/layout/Container";

function Hero() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-center gap-6 text-center">

          {/* Profile Image Placeholder */}
          <div className="h-64 w-64 overflow-hidden rounded-full border-4 border-stone bg-stone">
            <img
              src="/images/profile/profile.png"
              alt="Winston Abes profile placeholder"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Availability Badge */}
          <span className="rounded-full border border-stone px-4 py-2 text-xs font-semibold uppercase tracking-widest text-green-600">
            Available for Opportunities
          </span>

          {/* Name */}
          <h1 className="font-heading text-4xl font-bold text-ink md:text-6xl">
            Winston Abes
          </h1>

          {/* Professional Headline */}
          <h2 className="font-heading text-2xl text-ink md:text-3xl">
            AI-Native Full-Stack Developer
          </h2>

          {/* Supporting Description */}
          <div className="max-w-2xl">
            <p className="font-body text-base leading-relaxed text-ink/70 md:text-lg">
              <span className="font-semibold italic text-ink">
                Building practical digital experiences.
              </span>
              {" "}
              I build scalable applications by combining modern web
              technologies with AI-powered workflows.
            </p>
          </div>

        </div>
      </Container>
    </section>
  );
}

export default Hero;
