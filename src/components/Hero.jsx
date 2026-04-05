import { useState, useEffect } from "react";

const Hero = () => {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const texts = [
    "Escritora Creativa",
    "Productora Audiovisual",
    "Asistente de Dirección Teatral",
    "Creadora de Contenido",
  ];

  // Typewriter effect
  useEffect(() => {
    const timeout = setTimeout(
      () => {
        const current = texts[currentIndex];

        if (!isDeleting) {
          setCurrentText(current.substring(0, currentText.length + 1));

          if (currentText === current) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setCurrentText(current.substring(0, currentText.length - 1));

          if (currentText === "") {
            setIsDeleting(false);
            setCurrentIndex((prev) => (prev + 1) % texts.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [currentText, currentIndex, isDeleting, texts]);

  // Scroll listener for green blur animation
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Calculate green blur position based on scroll
  const getGreenBlurPosition = () => {
    const heroHeight = window.innerHeight;
    const scrollProgress = Math.min(scrollY / (heroHeight * 0.8), 1); // Complete animation at 80% of hero height

    // Initial position: center (50%)
    // Final position: bottom left (15%)
    const leftPosition = 50 - scrollProgress * 35; // 50% to 15%
    const topPosition = 10 + scrollProgress * 60; // 10rem to 70rem (bottom area)

    return {
      left: `${leftPosition}%`,
      top: `${topPosition}rem`,
      transform: `translateX(-50%) scale(${1 + scrollProgress * 0.3})`, // Slightly grow as it moves
      opacity: 0.7 - scrollProgress * 0.2, // Slightly fade as it moves
    };
  };

  return (
    <>
      {/* Animated background elements positioned outside section */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "120vh",
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        <div
          className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 absolute -top-24 sm:-top-40 -right-24 sm:-right-40 bg-pink-300 rounded-full opacity-70 animate-pulse-slow"
          style={{
            mixBlendMode: "multiply",
            filter: "blur(40px)",
          }}
        ></div>
        <div
          className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 absolute -bottom-32 sm:-bottom-60 -left-24 sm:-left-40 bg-orange-300 rounded-full opacity-70 animate-pulse-slow"
          style={{
            mixBlendMode: "multiply",
            filter: "blur(40px)",
          }}
        ></div>
        <div
          className="w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 absolute bg-green-300 rounded-full opacity-70 animate-pulse-slow"
          style={{
            ...getGreenBlurPosition(),
            mixBlendMode: "multiply",
            filter: "blur(40px)",
            transition: "all 0.3s ease-out",
          }}
        ></div>
      </div>

      <section
        style={{
          height: "100vh",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            textAlign: "center",
            position: "relative",
            zIndex: 10,
          }}
          className="px-4 sm:px-6 lg:px-8"
        >
          <div className="animate-fade-in">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6">
              <span className="gradient-text">Julieta Solange Fernandez</span>
            </h1>

            <div className="h-16 sm:h-20 mb-6 sm:mb-8">
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-medium text-gray-700">
                <span className="typewriter" aria-live="polite">
                  {currentText}
                </span>
              </h2>
            </div>

            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 mb-8 sm:mb-10 md:mb-12 max-w-3xl mx-auto leading-relaxed px-2 sm:px-0">
              Transformo ideas en historias cautivadoras. Especializada en
              guiones que conectan, emociones que perduran y narrativas que
              inspiran.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
              <button
                onClick={() =>
                  document
                    .getElementById("guiones")
                    .scrollIntoView({ behavior: "smooth" })
                }
                className="btn-primary text-sm sm:text-base md:text-lg py-3 px-6 sm:py-4 sm:px-8 w-full sm:w-auto min-w-[160px] sm:min-w-[180px] text-center"
              >
                Ver Mi Trabajo
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById("contacto")
                    .scrollIntoView({ behavior: "smooth" })
                }
                className="btn-secondary text-sm sm:text-base md:text-lg py-3 px-6 sm:py-4 sm:px-8 w-full sm:w-auto min-w-[160px] sm:min-w-[180px] text-center"
              >
                Contactar
              </button>
            </div>
          </div>
          <div className="flex justify-center mt-6 mt-16">
            <div className="animate-bounce">
              <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-primary-500 rounded-full flex justify-center">
                <div className="bg-gray-800 w-1 h-2 sm:h-3 bg-primary-500 rounded-full mt-1 sm:mt-2 animate-pulse-slow"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
