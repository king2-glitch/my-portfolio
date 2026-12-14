
import Container from "../../components/layout/Container";
import Button from "../../components/ui/Button";

function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-stone py-20 md:py-28"
    >
      <Container>
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-vermilion">
            05 / Get in Touch
          </p>

          <h2 className="mt-4 font-heading text-4xl font-bold md:text-6xl">
            Have a project or opportunity in mind?
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/70 md:text-lg">
            I'm open to opportunities where I can contribute,
            learn, and build useful digital solutions.
            Let's connect.
          </p>

          <div className="mt-8">
            <Button
              href="mailto:winstonabes16@gmail.com"
              variant="primary"
            >
              Send Me an Email ↗
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Contact;
