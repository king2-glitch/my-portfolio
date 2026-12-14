import Container from "./components/layout/Container";
import Navbar from "./components/layout/Navbar";
import Hero from "./sections/hero/Hero";

function App() {
  return (
    <main className="min-h-screen px-6 py-16">
      <Navbar/>
      <Hero/>
      <Container>
        <section className="space-y-8">

          <p className="font-body text-sm uppercase tracking-widest text-vermilion">
            Design System / 001
          </p>

          <h1 className="bg-amber-300 font-heading text-5xl md:text-7xl">
            Building things that matter.
          </h1>

          <p className="max-w-xl font-body text-base leading-relaxed">
            I build practical digital experiences using modern web technologies.
          </p>

          <h2>Bayot si Philip</h2>

        </section>
      </Container>
    </main>
  );
}

export default App;