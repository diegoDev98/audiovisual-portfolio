import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import MisEscrituras from "./components/MisEscrituras";
import PhoneCarousel from "./components/PhoneCarousel";
import InstagramShowcase from "./components/InstagramShowcase";
import GuionesShowcase from "./components/GuionesShowcase";
import Portfolio from "./components/Portfolio";
import Awards from "./components/Awards";
import Contact from "./components/Contact";
import CustomCursor from "./components/CustomCursor";

function App() {
  return (
    <div className="min-h-screen overflow-x-hidden w-full">
      <CustomCursor />
      <Navigation />
      <main className="w-full" role="main">
        <section id="inicio" aria-label="Inicio - Presentación de Juli">
          <Hero />
        </section>

        <section
          id="sobre-mi"
          className="relative"
          aria-label="Sobre Mí - Información personal y profesional"
        >
          <About />
          <MisEscrituras />
          <div
            style={{
              filter: "blur(16px)",
              background: "linear-gradient(180deg, #fcf1f7, #172d52)",
              zIndex: 10000,
              transform: "scaleX(1.5)",
            }}
            className="absolute bottom-[-50px] left-0 right-0 h-[100px] bg-gradient-to-b from-transparent via-gray-800/10 to-gray-900/30 pointer-events-none"
            aria-hidden="true"
          ></div>
        </section>

        <section
          className="relative"
          aria-label="Proyectos Destacados - Carousel de trabajos"
        >
          <PhoneCarousel />
          <div
            style={{
              filter: "blur(16px)",
              background: "linear-gradient(180deg, #191c33, #8855ae)",
              zIndex: 10000,
              transform: "scaleX(1.5)",
            }}
            className="absolute bottom-[-50px] left-0 right-0 h-[100px] bg-gradient-to-b from-transparent via-gray-800/10 to-gray-900/30 pointer-events-none"
            aria-hidden="true"
          ></div>
        </section>

        <section
          className="relative"
          aria-label="Showcase de Instagram - Contenido en redes sociales"
        >
          <InstagramShowcase autoScrollInterval={4000} pauseOnHover={true} />
          <div
            style={{
              filter: "blur(16px)",
              background: "linear-gradient(180deg,#8855ae, #191c33 )",
              zIndex: 10000,
              transform: "scaleX(1.5)",
            }}
            className="absolute bottom-[-50px] left-0 right-0 h-[100px] bg-gradient-to-b from-transparent via-gray-800/10 to-gray-900/30 pointer-events-none"
            aria-hidden="true"
          ></div>
        </section>

        <section
          id="guiones"
          className="relative"
          aria-label="Guiones - Trabajos de escritura y narrativa"
        >
          <GuionesShowcase characterTypewriter={true} />
          <div
            style={{
              filter: "blur(16px)",
              background: "linear-gradient(180deg,#172d52, #fcf1f7 )",
              zIndex: 10000,
              transform: "scaleX(1.5)",
            }}
            className="absolute bottom-[-50px] left-0 right-0 h-[100px] bg-gradient-to-b from-transparent via-gray-800/10 to-gray-900/30 pointer-events-none"
            aria-hidden="true"
          ></div>
        </section>

        <section
          id="portfolio"
          className="relative"
          aria-label="Portfolio - Otros proyectos y trabajos"
        >
          <Portfolio />
          <div
            style={{
              filter: "blur(16px)",
              background: "linear-gradient(180deg, #fcf1f7, #1a1a2e)",
              zIndex: 10000,
              transform: "scaleX(1.5)",
            }}
            className="absolute bottom-[-50px] left-0 right-0 h-[100px] bg-gradient-to-b from-transparent via-gray-800/10 to-gray-900/30 pointer-events-none"
            aria-hidden="true"
          ></div>
        </section>

        <section
          id="reconocimientos"
          className="relative"
          aria-label="Reconocimientos - Premios y publicaciones"
        >
          <Awards />
          <div
            style={{
              filter: "blur(16px)",
              background: "linear-gradient(180deg, #1a1a2e, #fcf1f7)",
              zIndex: 10000,
              transform: "scaleX(1.5)",
            }}
            className="absolute bottom-[-50px] left-0 right-0 h-[100px] bg-gradient-to-b from-transparent via-gray-800/10 to-gray-900/30 pointer-events-none"
            aria-hidden="true"
          ></div>
        </section>

        <section
          id="contacto"
          aria-label="Contacto - Información de contacto y formulario"
        >
          <Contact />
        </section>
      </main>
    </div>
  );
}

export default App;
