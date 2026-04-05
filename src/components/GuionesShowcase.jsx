import { useState, useEffect, useRef } from "react";

const GuionesShowcase = ({ characterTypewriter = false }) => {
  const [selectedScript, setSelectedScript] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isTypewriterActive, setIsTypewriterActive] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef(null);
  const audioRef = useRef(null);
  const videoRef = useRef(null);
  const scriptContentRef = useRef(null);
  const fullscreenContainerRef = useRef(null);

  const scripts = [
    {
      id: 1,
      title: "Susurros en la Lluvia",
      genre: "Drama",
      color: "#8b5cf6",
      bgGradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      mood: "Melancólico",
      duration: "15 min",
      setting: "Café urbano",
      videoUrl: "/videos/rainy_day.mp4",
      musicUrl: "/music/rain.mp3", // Melancholic rain ambience
      backgroundVideo: {
        enabled: true, // Set to true to enable background video
        src: "/videos/rainy_day.mp4", // Path to video file
        opacity: 0.3, // Video opacity (0.0 to 1.0)
        volume: 0.1, // Video volume (0.0 to 1.0)
      },
      lines: [
        "FADE IN:",
        "",
        "EXT. CAFÉ DE BARRIO - TARDE LLUVIOSA",
        "",
        "La lluvia golpea suavemente los cristales del pequeño café.",
        "MARÍA (28), con ojos melancólicos, observa a través de la ventana",
        "mientras sostiene una taza de café humeante.",
        "",
        "MARÍA (V.O.)",
        "Hay días en que la lluvia parece susurrar secretos",
        "que solo el corazón puede entender...",
        "",
        "CORTE A:",
        "",
        "INT. CAFÉ - CONTINÚA",
        "",
        "María escribe en su cuaderno, las palabras fluyen",
        "como la lluvia exterior. Un EXTRAÑO (30s) se acerca tímidamente.",
        "",
        "EXTRAÑO",
        "¿Puedo sentarme? Todos los demás lugares están ocupados.",
        "",
        "María levanta la vista, sus ojos se encuentran.",
        "Un momento de conexión silenciosa.",
      ],
      description:
        "Un drama íntimo sobre conexiones inesperadas y segundas oportunidades en una tarde lluviosa.",
      pages: 45,
      status: "Finalizado",
      characters: ["María", "El Extraño"],
      themes: ["Soledad", "Conexión humana", "Destino"],
      pdfUrl: "/pdfs/example.pdf", // Optional PDF download
    },
    {
      id: 2,
      title: "El Último Verso",
      genre: "Romance",
      color: "#ec4899",
      bgGradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      mood: "Romántico",
      duration: "12 min",
      setting: "Librería antigua",
      musicUrl: "https://www.soundjay.com/misc/sounds/romantic-piano.wav", // Romantic piano melody

      lines: [
        "FADE IN:",
        "",
        "INT. LIBRERÍA ANTIGUA - ATARDECER",
        "",
        "Entre estantes polvorientos, ELENA (25) descubre",
        "un libro de poesía olvidado. Al abrirlo, encuentra",
        "una nota manuscrita.",
        "",
        "ELENA (leyendo)",
        '"Para quien encuentre estos versos: cada palabra',
        'fue escrita pensando en un amor que nunca llegó..."',
        "",
        "Sus dedos trazan las palabras con delicadeza.",
        "De repente, una voz la sobresalta.",
        "",
        "DIEGO (O.S.)",
        "Ese era mi libro.",
        "",
        "Elena se gira. DIEGO (27), con mirada nostálgica,",
        "sonríe desde el pasillo.",
        "",
        "DIEGO (CONT'D)",
        "Lo perdí hace tres años. Pensé que nunca",
        "lo volvería a ver.",
        "",
        "ELENA",
        "¿Tú escribiste esto?",
        "",
        "Un silencio cargado de posibilidades",
        "llena el espacio entre ellos.",
      ],
      description:
        "Una historia de amor que florece entre páginas y versos perdidos en una librería del tiempo.",
      pages: 38,
      status: "En desarrollo",
      characters: ["Elena", "Diego"],
      themes: ["Amor perdido", "Destino", "Literatura"],
      // No PDF available for this script (in development)
    },
    {
      id: 3,
      title: "El Arte en Tiempos de Cólera",
      genre: "Drama",
      color: "#f59e0b",
      bgGradient: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
      mood: "Reflexivo",
      duration: "22 min",
      setting: "Conurbano bonaerense",
      musicUrl: "/music/contemplative.mp3", // Contemplative acoustic music
      backgroundVideo: {
        enabled: false, // Set to true to enable background video
        src: "/videos/urban-morning.mp4", // Path to video file
        opacity: 0.2, // Video opacity (0.0 to 1.0)
        volume: 0.05, // Video volume (0.0 to 1.0)
      },
      lines: [
        "TÍTULO: EL ARTE EN TIEMPOS DE CÓLERA",
        "AUTORA: FERNÁNDEZ JULIETA",
        "GUIÓN LITERARIO",
        "",
        "FADE IN:",
        "",
        "ESC 1- INT- HABITACIÓN DE LA PENSIÓN- AMANECER",
        "",
        "ANTONIO (33) vive en un barrio del conurbano de Buenos Aires.",
        "Alquila una habitación en una vieja pensión y vive con su gato",
        "llamado RAÚL, un gato color naranja.",
        "",
        "Antonio se levanta de la cama de mala manera y le habla a su gato.",
        "",
        "ANTONIO",
        "¿Por qué no me dejaste dormir?",
        "Tenés agua, comida,",
        "una cama que, aunque la",
        "compartimos es de los dos...",
        "",
        "Su gato lo escucha. Lo persigue con la mirada curiosa.",
        "Se prepara el mate con burrito. Lo apoya en una pequeña mesita antigua.",
        "Se sienta en la punta de la cama. Suspira. Toma cuatro mates.",
        "",
        "Mira el celular. Se levanta, prepara su mochila.",
        "Busca sus auriculares, los encuentra mordidos debajo de la mesa.",
        "Ya no funcionan. Mira directamente a su gato.",
        "",
        "ANTONIO (enojado)",
        "¡Raúl, gato de mierda!",
        "¿Qué voy a hacer con vos?",
        "¡No te entiendo la verdad!",
        "",
        "Raúl lo sigue observando sentado en la punta de la cama.",
        "",
        "ESC 2- INT-BAÑO DE LA HABITACIÓN DE LA PENSIÓN- DÍA",
        "",
        "Antonio se cepilla los dientes. Mira por el pequeño ventanal",
        "del baño que da a la calle. Ya es de día y llueve.",
        "",
        "ANTONIO",
        "Qué día de mierda.",
        "¿Todo mal me va a salir?",
        "",
        "ESC 3- INT- HABITACIÓN DE LA PENSIÓN- DÍA",
        "",
        "Antonio agarra la SUBE, las llaves, la mochila.",
        "Le da un beso a Raúl, le acaricia la cabeza levemente.",
        "Sale de la habitación.",
        "",
        "ESC 4- INT- PASILLO DE LA PENSIÓN- DÍA",
        "",
        "En el pasillo que lo lleva de la habitación a la calle",
        "se cruza con JESÚS (60), el dueño de la pensión.",
        "",
        "ANTONIO",
        "Buen día, Jesús.",
        "",
        "JESÚS",
        "¡Bueno va a ser el día que no te tenga",
        "que apurar para que me pagues pibe!",
        "",
        "ANTONIO",
        "Bueno Jesús vos sabés que lo que yo más",
        "quiero es pagarte a tiempo,",
        "pero hubo un problema",
        "con los sueldos en la fábrica",
        "y se atrasaron, otra vez.",
        "",
        "JESÚS",
        "Siempre una excusa diferente pibe.",
        "¡Me tenés harto!",
        "",
        "Antonio sigue caminando mientras aprieta los puños de bronca.",
        "No dice nada.",
        "",
        "JESÚS (CONT'D)",
        "¡Y fíjate qué hacés con ese",
        "gato porque anoche",
        "les rompió las bolas",
        "a todos los vecinos!",
        "",
        "Antonio se da vuelta. Lo mira a los ojos a Jesús.",
        "",
        "ANTONIO",
        "¿Por qué no te vas",
        "a cagar viejo?",
        "",
        "El joven se dirige a la puerta principal de la pensión.",
        "Pega un portazo. Sale a la calle.",
        "",
        "ESC 5- EXT- CALLE -DÍA",
        "",
        "A Antonio se le cae una lágrima. Se la seca.",
        "Camina unos pasos hasta la parada del colectivo.",
        "En la fila del colectivo tiene adelante 8 personas.",
        "",
        "Entre ellas hay una familia conformada por tres niños,",
        "una mujer y un hombre. Todos llevan puesta una mochila",
        "bastante cargada excepto el hombre que lleva una guitarra.",
        "",
        "FADE OUT.",
      ],
      description:
        "Un drama íntimo sobre un joven trabajador que redescubre su pasión por el arte en medio de las dificultades cotidianas del conurbano bonaerense.",
      pages: 13,
      status: "Finalizado",
      characters: ["Antonio", "Raúl (gato)", "Jesús", "Guillermo"],
      themes: ["Arte y supervivencia", "Redescubrimiento personal"],
    },
  ];

  // Handle window resize for mobile detection
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Set initial value
    handleResize();

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Initialize media with first script and start typewriter
  useEffect(() => {
    // Initialize audio
    if (audioRef.current && scripts[0]?.musicUrl) {
      audioRef.current.src = scripts[0].musicUrl;
      audioRef.current.volume = 0.2; // Set volume to 20%
      audioRef.current.load();
    }

    // Initialize video
    loadVideo(0);

    // Start typewriter effect automatically
    setTimeout(() => {
      setIsTypewriterActive(true);
      setIsPlaying(true);
    }, 1000);
  }, []);

  // Fullscreen event listeners
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isCurrentlyFullscreen = !!(
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.mozFullScreenElement ||
        document.msFullscreenElement
      );
      setIsFullscreen(isCurrentlyFullscreen);

      // Ensure visibility is true when entering fullscreen
      if (isCurrentlyFullscreen) {
        setIsVisible(true);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isFullscreen) {
        exitFullscreen();
      }
      if (event.key === "f" || event.key === "F") {
        if (event.ctrlKey || event.metaKey) {
          event.preventDefault();
          toggleFullscreen();
        }
      }
    };

    // Add event listeners
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    document.addEventListener("mozfullscreenchange", handleFullscreenChange);
    document.addEventListener("MSFullscreenChange", handleFullscreenChange);
    document.addEventListener("keydown", handleKeyDown);

    // Cleanup
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener(
        "webkitfullscreenchange",
        handleFullscreenChange
      );
      document.removeEventListener(
        "mozfullscreenchange",
        handleFullscreenChange
      );
      document.removeEventListener(
        "MSFullscreenChange",
        handleFullscreenChange
      );
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullscreen]);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Don't update visibility state when in fullscreen mode
        if (!isFullscreen) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current && !isFullscreen) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isFullscreen]);

  // Typewriter effect with auto-scroll
  useEffect(() => {
    if (isTypewriterActive && (isVisible || isFullscreen)) {
      const lines = scripts[selectedScript].lines;

      if (characterTypewriter) {
        // Character-by-character typewriter mode
        if (currentLine < lines.length) {
          const currentLineText = lines[currentLine];

          if (currentChar < currentLineText.length) {
            // Type next character
            const timer = setTimeout(
              () => {
                setCurrentChar((prev) => prev + 1);
              },
              currentLineText === "" ? 0 : 50
            ); // 50ms per character, instant for empty lines
            return () => clearTimeout(timer);
          } else {
            // Move to next line
            const timer = setTimeout(
              () => {
                setCurrentLine((prev) => prev + 1);
                setCurrentChar(0);

                // Auto-scroll to keep the current line visible (for mobile and video-enabled scripts)
                if (
                  scriptContentRef.current &&
                  (window.innerWidth < 768 ||
                    scripts[selectedScript].backgroundVideo?.enabled)
                ) {
                  setTimeout(() => {
                    const container = scriptContentRef.current;
                    const containerHeight = container.clientHeight;
                    const scrollTop = container.scrollTop;

                    // Get actual line height from the rendered content
                    const lines = container.querySelectorAll("div");
                    if (lines.length > 0) {
                      const actualLineHeight = lines[0].offsetHeight;
                      const currentLinePosition =
                        (currentLine + 1) * actualLineHeight;

                      // If the current line is near the bottom of the visible area, scroll down
                      if (
                        currentLinePosition >
                        scrollTop + containerHeight - 80
                      ) {
                        container.scrollTo({
                          top: Math.max(
                            0,
                            currentLinePosition - containerHeight + 120
                          ),
                          behavior: "smooth",
                        });
                      }
                    }
                  }, 100);
                }
              },
              currentLineText === "" ? 300 : 800
            ); // Pause between lines
            return () => clearTimeout(timer);
          }
        } else {
          // Restart the typewriter effect
          setIsTypewriterActive(false);
          setTimeout(() => {
            setCurrentLine(0);
            setCurrentChar(0);
            // Reset scroll to top when restarting
            if (scriptContentRef.current) {
              scriptContentRef.current.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }
            setIsTypewriterActive(true);
          }, 3000); // Restart after 3 seconds
        }
      } else {
        // Original line-by-line typewriter mode
        if (currentLine < lines.length) {
          const timer = setTimeout(
            () => {
              setCurrentLine((prev) => {
                const newLine = prev + 1;

                // Auto-scroll to keep the current line visible (for mobile and video-enabled scripts)
                if (
                  scriptContentRef.current &&
                  (window.innerWidth < 768 ||
                    scripts[selectedScript].backgroundVideo?.enabled)
                ) {
                  setTimeout(() => {
                    const container = scriptContentRef.current;
                    const containerHeight = container.clientHeight;
                    const scrollTop = container.scrollTop;

                    // Get actual line height from the rendered content
                    const lines = container.querySelectorAll("div");
                    if (lines.length > 0) {
                      const actualLineHeight = lines[0].offsetHeight;
                      const currentLinePosition = newLine * actualLineHeight;

                      // If the current line is near the bottom of the visible area, scroll down
                      if (
                        currentLinePosition >
                        scrollTop + containerHeight - 80
                      ) {
                        container.scrollTo({
                          top: Math.max(
                            0,
                            currentLinePosition - containerHeight + 120
                          ),
                          behavior: "smooth",
                        });
                      }
                    }
                  }, 100);
                }

                return newLine;
              });
            },
            lines[currentLine] === "" ? 500 : 1500
          ); // Faster for empty lines
          return () => clearTimeout(timer);
        } else {
          setIsTypewriterActive(false);
          setTimeout(() => {
            setCurrentLine(0);
            setCurrentChar(0);
            // Reset scroll to top when restarting
            if (scriptContentRef.current) {
              scriptContentRef.current.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }
            setIsTypewriterActive(true);
          }, 3000); // Restart after 3 seconds
        }
      }
    }
  }, [
    currentLine,
    currentChar,
    isTypewriterActive,
    selectedScript,
    isVisible,
    scripts,
    characterTypewriter,
    isFullscreen,
  ]);

  // Music control functions
  const playMusic = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.2; // Ensure volume is set to 20%
      audioRef.current.play().catch((error) => {
        console.log("Audio play failed:", error);
        setIsMusicPlaying(false);
      });
    }
  };

  const pauseMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
    }
  };

  const stopMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsMusicPlaying(false);
    }
  };

  // Video control functions
  const playVideo = () => {
    if (videoRef.current && scripts[selectedScript].backgroundVideo?.enabled) {
      videoRef.current.play().catch((error) => {
        console.log("Video play failed:", error);
      });
    }
  };

  const pauseVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const stopVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const loadVideo = (scriptIndex) => {
    const script = scripts[scriptIndex];
    if (videoRef.current && script.backgroundVideo?.enabled) {
      videoRef.current.src = script.backgroundVideo.src;
      videoRef.current.volume = script.backgroundVideo.volume;
      videoRef.current.load();
      setIsVideoLoaded(true);
    } else {
      setIsVideoLoaded(false);
    }
  };

  // Fullscreen control functions
  const enterFullscreen = () => {
    if (fullscreenContainerRef.current) {
      if (fullscreenContainerRef.current.requestFullscreen) {
        fullscreenContainerRef.current.requestFullscreen();
      } else if (fullscreenContainerRef.current.webkitRequestFullscreen) {
        fullscreenContainerRef.current.webkitRequestFullscreen();
      } else if (fullscreenContainerRef.current.mozRequestFullScreen) {
        fullscreenContainerRef.current.mozRequestFullScreen();
      } else if (fullscreenContainerRef.current.msRequestFullscreen) {
        fullscreenContainerRef.current.msRequestFullscreen();
      }
    }
  };

  const exitFullscreen = () => {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.mozCancelFullScreen) {
      document.mozCancelFullScreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
  };

  const toggleFullscreen = () => {
    if (isFullscreen) {
      exitFullscreen();
    } else {
      enterFullscreen();
    }
  };

  // PDF download function
  const downloadPDF = () => {
    const currentScript = scripts[selectedScript];
    if (currentScript.pdfUrl) {
      try {
        // Create a temporary anchor element to trigger download
        const link = document.createElement("a");
        link.href = currentScript.pdfUrl;
        link.download = `${currentScript.title
          .replace(/\s+/g, "-")
          .toLowerCase()}.pdf`;
        link.target = "_blank";

        // Append to body, click, and remove
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        console.log(`Downloading PDF: ${currentScript.title}`);
      } catch (error) {
        console.error("Error downloading PDF:", error);
        alert("Error al descargar el PDF. Por favor, inténtalo de nuevo.");
      }
    }
  };

  const handleScriptChange = (index) => {
    // Stop current media and typewriter
    stopMusic();
    stopVideo();
    setIsTypewriterActive(false);

    setSelectedScript(index);
    setCurrentLine(0);
    setCurrentChar(0);
    setIsPlaying(false);

    // Load new media and start typewriter
    setTimeout(() => {
      // Load music
      if (audioRef.current) {
        audioRef.current.src = scripts[index].musicUrl;
        audioRef.current.volume = 0.2; // Set volume to 20%
        audioRef.current.load();
      }

      // Load video
      loadVideo(index);

      setIsPlaying(true);
      setIsTypewriterActive(true);
      playMusic();
      playVideo();
    }, 500);
  };

  const togglePlayback = () => {
    if (!isPlaying) {
      setCurrentLine(0);
      setCurrentChar(0);
      setIsPlaying(true);
      setIsTypewriterActive(true);
      playMusic();
      playVideo();
    } else {
      setIsPlaying(false);
      setIsTypewriterActive(false);
      pauseMusic();
      pauseVideo();
    }
  };

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: "100vh",
        padding: isMobile ? "3rem 1rem" : "5rem 1.5rem",
        background:
          "linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Audio element for music playback */}
      <audio
        ref={audioRef}
        loop
        preload="metadata"
        volume={0.1}
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
        onEnded={() => setIsMusicPlaying(false)}
        onError={(e) => {
          console.log("Audio error:", e);
          setIsMusicPlaying(false);
        }}
        onLoadStart={() => console.log("Loading audio...")}
        onCanPlay={() => console.log("Audio ready to play")}
        onLoadedData={() => {
          // Ensure volume is set when audio loads
          if (audioRef.current) {
            audioRef.current.volume = 1;
          }
        }}
      />

      {/* Cinematic background effects */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "radial-gradient(circle at 30% 20%, rgba(237, 95, 255, 0.1) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(249, 115, 22, 0.1) 0%, transparent 50%)",
          animation: "float 8s ease-in-out infinite",
        }}
      ></div>

      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          position: "relative",
          zIndex: 10,
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: isMobile ? "2rem" : "4rem",
            transform: isVisible ? "translateY(0)" : "translateY(50px)",
            opacity: isVisible ? 1 : 0,
            transition: "all 0.8s ease",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(2rem, 6vw, 4rem)",
              fontWeight: "bold",
              marginBottom: "1.5rem",
              color: "white",
            }}
          >
            <span className="gradient-text">Mis Guiones</span>
          </h2>
          <p
            style={{
              fontSize: isMobile ? "1rem" : "1.25rem",
              color: "rgba(255, 255, 255, 0.8)",
              maxWidth: "48rem",
              margin: "0 auto 1.5rem auto",
              lineHeight: 1.7,
              padding: isMobile ? "0 0.5rem" : "0",
            }}
          >
            Cada guión es un universo de emociones esperando cobrar vida.
            Explora mis creaciones a través de una experiencia cinematográfica
            inmersiva.
          </p>
          <div
            style={{
              width: "6rem",
              height: "0.25rem",
              background: "linear-gradient(135deg, #ed5fff 0%, #f97316 100%)",
              margin: "0 auto",
              borderRadius: "9999px",
            }}
          ></div>
        </div>

        {/* Script Selection Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile
              ? "1fr"
              : window.innerWidth < 1024
              ? "repeat(2, 1fr)"
              : "repeat(auto-fit, minmax(300px, 1fr))",
            gap: isMobile ? "1rem" : "1.5rem",
            marginBottom: isMobile ? "2rem" : "3rem",
          }}
        >
          {scripts.map((script, index) => (
            <div
              key={script.id}
              onClick={() => handleScriptChange(index)}
              style={{
                background:
                  selectedScript === index
                    ? script.bgGradient
                    : "rgba(255, 255, 255, 0.1)",
                backdropFilter: "blur(10px)",
                borderRadius: "1rem",
                padding: isMobile ? "1rem" : "1.5rem",
                cursor: "pointer",
                transition: "all 0.3s ease",
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                opacity: isVisible ? 1 : 0,
                border:
                  selectedScript === index
                    ? "2px solid rgba(255, 255, 255, 0.3)"
                    : "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow:
                  selectedScript === index
                    ? "0 20px 40px rgba(0, 0, 0, 0.3)"
                    : "0 10px 20px rgba(0, 0, 0, 0.1)",
              }}
              onMouseEnter={(e) => {
                if (selectedScript !== index) {
                  e.currentTarget.style.transform =
                    "translateY(-5px) scale(1.02)";
                  e.currentTarget.style.background =
                    "rgba(255, 255, 255, 0.15)";
                }
              }}
              onMouseLeave={(e) => {
                if (selectedScript !== index) {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                }
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "1rem",
                }}
              >
                <h3
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: "bold",
                    color: "white",
                    marginBottom: "0.5rem",
                  }}
                >
                  {script.title}
                </h3>
                <span
                  style={{
                    background: "rgba(255, 255, 255, 0.2)",
                    color: "white",
                    padding: "0.25rem 0.75rem",
                    borderRadius: "9999px",
                    fontSize: "0.75rem",
                    fontWeight: "500",
                  }}
                >
                  {script.genre}
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    window.innerWidth < 480 ? "1fr" : "1fr 1fr",
                  gap: "0.5rem",
                  marginBottom: "1rem",
                  fontSize: isMobile ? "0.8rem" : "0.875rem",
                  color: "rgba(255, 255, 255, 0.8)",
                }}
              >
                <div>🎭 {script.mood}</div>
                <div>⏱️ {script.duration}</div>
                <div>📍 {script.setting}</div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  📄 {script.pages} páginas
                  {script.pdfUrl && (
                    <span
                      style={{
                        background:
                          "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                        color: "white",
                        padding: "0.125rem 0.375rem",
                        borderRadius: "0.25rem",
                        fontSize: "0.625rem",
                        fontWeight: "bold",
                      }}
                    >
                      PDF
                    </span>
                  )}
                </div>
              </div>

              <p
                style={{
                  color: "rgba(255, 255, 255, 0.9)",
                  fontSize: isMobile ? "0.8rem" : "0.875rem",
                  lineHeight: 1.5,
                  marginBottom: "1rem",
                }}
              >
                {script.description}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "0.5rem",
                  flexWrap: "wrap",
                }}
              >
                {script.themes.map((theme, themeIndex) => (
                  <span
                    key={themeIndex}
                    style={{
                      background: "rgba(255, 255, 255, 0.15)",
                      color: "white",
                      padding: "0.25rem 0.5rem",
                      borderRadius: "0.5rem",
                      fontSize: "0.75rem",
                    }}
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Cinematic Script Viewer */}
        <div
          ref={fullscreenContainerRef}
          style={{
            background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
            borderRadius: isFullscreen ? "0" : isMobile ? "1rem" : "2rem",
            padding: isFullscreen ? "1rem" : isMobile ? "1rem" : "2rem",
            boxShadow: isFullscreen ? "none" : "0 25px 50px rgba(0, 0, 0, 0.5)",
            border: isFullscreen
              ? "none"
              : "1px solid rgba(255, 255, 255, 0.1)",
            // Only apply intersection observer animations when not in fullscreen
            ...(!isFullscreen && {
              transform: isVisible ? "translateY(0)" : "translateY(50px)",
              opacity: isVisible ? 1 : 0,
              transition: "all 0.8s ease 0.4s",
            }),
            ...(isFullscreen && {
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              zIndex: 9999,
              display: "flex",
              flexDirection: "column",
              background:
                "linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)",
              transform: "translateY(0)",
              opacity: 1,
              transition: "none",
            }),
          }}
        >
          {/* Video Player Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: isMobile ? "1rem" : "2rem",
              padding: isMobile ? "0.75rem" : "1rem",
              background: "rgba(0, 0, 0, 0.3)",
              borderRadius: isMobile ? "0.75rem" : "1rem",
              flexWrap: isMobile ? "wrap" : "nowrap",
              gap: isMobile ? "1rem" : "0",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: window.innerWidth < 768 ? "0.5rem" : "1rem",
                flexWrap: window.innerWidth < 768 ? "wrap" : "nowrap",
                width: window.innerWidth < 768 ? "100%" : "auto",
              }}
            >
              <button
                onClick={togglePlayback}
                style={{
                  width: "3rem",
                  height: "3rem",
                  borderRadius: "50%",
                  background: scripts[selectedScript].bgGradient,
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.25rem",
                  color: "white",
                  boxShadow: "0 10px 20px rgba(0, 0, 0, 0.3)",
                  position: "relative",
                }}
              >
                {isPlaying ? "⏸️" : "▶️"}
                {isMusicPlaying && (
                  <div
                    style={{
                      position: "absolute",
                      top: "-2px",
                      right: "-2px",
                      width: "12px",
                      height: "12px",
                      background: "#22c55e",
                      borderRadius: "50%",
                      border: "2px solid white",
                      animation: "pulse 2s infinite",
                    }}
                  ></div>
                )}
              </button>

              <button
                onClick={isMusicPlaying ? pauseMusic : playMusic}
                style={{
                  width: "2.5rem",
                  height: "2.5rem",
                  borderRadius: "50%",
                  background: isMusicPlaying
                    ? "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)"
                    : "rgba(255, 255, 255, 0.1)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1rem",
                  color: "white",
                  boxShadow: "0 5px 15px rgba(0, 0, 0, 0.2)",
                  transition: "all 0.3s ease",
                }}
                title={isMusicPlaying ? "Pausar música" : "Reproducir música"}
              >
                {isMusicPlaying ? "🔊" : "🔇"}
              </button>

              <button
                onClick={toggleFullscreen}
                style={{
                  width: "2.5rem",
                  height: "2.5rem",
                  borderRadius: "50%",
                  background: isFullscreen
                    ? "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)"
                    : "rgba(255, 255, 255, 0.1)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1rem",
                  color: "white",
                  boxShadow: "0 5px 15px rgba(0, 0, 0, 0.2)",
                  transition: "all 0.3s ease",
                }}
                title={
                  isFullscreen
                    ? "Salir de pantalla completa (Esc)"
                    : "Pantalla completa (Ctrl+F)"
                }
              >
                {isFullscreen ? "🗗" : "⛶"}
              </button>

              {/* PDF Download Button - Only show if PDF is available */}
              {scripts[selectedScript].pdfUrl && (
                <button
                  onClick={downloadPDF}
                  style={{
                    width: "2.5rem",
                    height: "2.5rem",
                    borderRadius: "50%",
                    background:
                      "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1rem",
                    color: "white",
                    boxShadow: "0 5px 15px rgba(0, 0, 0, 0.2)",
                    transition: "all 0.3s ease",
                  }}
                  title={`Descargar PDF: ${scripts[selectedScript].title}`}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.1)";
                    e.currentTarget.style.background =
                      "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.background =
                      "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)";
                  }}
                >
                  📄
                </button>
              )}

              <div
                style={{
                  width: window.innerWidth < 768 ? "100%" : "auto",
                  marginTop: window.innerWidth < 768 ? "0.5rem" : "0",
                }}
              >
                <h3
                  style={{
                    color: "white",
                    fontSize: window.innerWidth < 768 ? "1.25rem" : "1.5rem",
                    fontWeight: "bold",
                    marginBottom: "0.25rem",
                  }}
                >
                  {scripts[selectedScript].title}
                </h3>
                <div
                  style={{
                    display: "flex",
                    gap: window.innerWidth < 768 ? "0.5rem" : "1rem",
                    fontSize: window.innerWidth < 768 ? "0.75rem" : "0.875rem",
                    color: "rgba(255, 255, 255, 0.7)",
                    flexWrap: "wrap",
                  }}
                >
                  <span>🎬 {scripts[selectedScript].genre}</span>
                  <span>⏱️ {scripts[selectedScript].duration}</span>
                  <span>📍 {scripts[selectedScript].setting}</span>
                  <span
                    style={{
                      color: isMusicPlaying
                        ? "#22c55e"
                        : "rgba(255, 255, 255, 0.7)",
                      fontWeight: isMusicPlaying ? "bold" : "normal",
                    }}
                  >
                    🎵 {scripts[selectedScript].mood}
                  </span>
                  {scripts[selectedScript].backgroundVideo?.enabled && (
                    <span
                      style={{
                        color:
                          isVideoLoaded && isPlaying
                            ? "#3b82f6"
                            : "rgba(255, 255, 255, 0.7)",
                        fontWeight:
                          isVideoLoaded && isPlaying ? "bold" : "normal",
                      }}
                    >
                      🎥 Video
                    </span>
                  )}
                  {scripts[selectedScript].pdfUrl && (
                    <span
                      style={{
                        color: "#f59e0b",
                        fontWeight: "bold",
                      }}
                    >
                      📄 PDF
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "0.5rem",
              }}
            >
              <div
                style={{
                  width: "0.75rem",
                  height: "0.75rem",
                  borderRadius: "50%",
                  background: "#ff5f56",
                }}
              ></div>
              <div
                style={{
                  width: "0.75rem",
                  height: "0.75rem",
                  borderRadius: "50%",
                  background: "#ffbd2e",
                }}
              ></div>
              <div
                style={{
                  width: "0.75rem",
                  height: "0.75rem",
                  borderRadius: "50%",
                  background: "#27ca3f",
                }}
              ></div>
            </div>
          </div>

          {/* Script Content with Typewriter Effect */}
          <div
            style={{
              position: "relative",
              borderRadius: "1rem",
              overflow: "hidden",
            }}
          >
            {/* Background video element - positioned behind the entire script area */}
            {scripts[selectedScript].backgroundVideo?.enabled && (
              <video
                ref={videoRef}
                loop
                autoPlay={true}
                muted={true}
                preload="metadata"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: scripts[selectedScript].backgroundVideo.opacity,
                  zIndex: 1,
                  pointerEvents: "none",
                  borderRadius: "1rem",
                }}
                onError={(e) => {
                  console.log("Video error:", e);
                  console.log(
                    "Video src:",
                    scripts[selectedScript].backgroundVideo.src
                  );
                  setIsVideoLoaded(false);
                }}
                onLoadedData={() => {
                  console.log(
                    "Video loaded successfully:",
                    scripts[selectedScript].backgroundVideo.src
                  );
                  setIsVideoLoaded(true);
                }}
                onLoadStart={() => {
                  console.log(
                    "Video loading started:",
                    scripts[selectedScript].backgroundVideo.src
                  );
                }}
                onCanPlay={() => {
                  console.log(
                    "Video can play:",
                    scripts[selectedScript].backgroundVideo.src
                  );
                }}
              />
            )}

            <div
              ref={scriptContentRef}
              className={
                scripts[selectedScript].backgroundVideo?.enabled ||
                window.innerWidth < 768
                  ? "script-content"
                  : ""
              }
              style={{
                background: "rgba(0, 0, 0, 0.4)",
                borderRadius: isFullscreen
                  ? "0.5rem"
                  : window.innerWidth < 768
                  ? "0.75rem"
                  : "1rem",
                padding: isFullscreen
                  ? window.innerWidth < 768
                    ? "1rem"
                    : "1.5rem"
                  : window.innerWidth < 768
                  ? "1rem"
                  : "2rem",
                ...(scripts[selectedScript].backgroundVideo?.enabled ||
                window.innerWidth < 768
                  ? {
                      height: isFullscreen
                        ? "calc(100vh - 275px)"
                        : window.innerWidth < 768
                        ? "350px"
                        : "500px",
                      overflowY: "auto",
                      overflowX: "hidden",
                    }
                  : {
                      minHeight: isFullscreen
                        ? "calc(100vh - 275px)"
                        : window.innerWidth < 768
                        ? "300px"
                        : "400px",
                      overflow: "hidden",
                    }),
                fontFamily: "Courier New, monospace",
                fontSize: isFullscreen
                  ? window.innerWidth < 768
                    ? "0.9rem"
                    : "1.1rem"
                  : window.innerWidth < 768
                  ? "0.8rem"
                  : "1rem",
                lineHeight: 1.8,
                color: "white",
                position: "relative",
                zIndex: 10,
                ...(isFullscreen && {
                  flex: 1,
                }),
              }}
            >
              {/* Scanlines effect */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background:
                    "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 255, 255, 0.03) 2px, rgba(255, 255, 255, 0.03) 4px)",
                  pointerEvents: "none",
                  zIndex: 5,
                }}
              ></div>

              {/* Text content wrapper with higher z-index */}
              <div
                style={{
                  position: "relative",
                  zIndex: 10,
                }}
              >
                {characterTypewriter
                  ? // Character-by-character rendering
                    scripts[selectedScript].lines
                      .slice(0, currentLine + 1)
                      .map((line, index) => {
                        let displayText = line;
                        let showCursor = false;

                        if (index === currentLine) {
                          // Current line being typed
                          displayText = line.slice(0, currentChar);
                          showCursor =
                            isTypewriterActive && currentChar < line.length;
                        } else if (index < currentLine) {
                          // Completed lines
                          displayText = line;
                        }

                        return (
                          <div
                            key={index}
                            style={{
                              marginBottom: line === "" ? "1rem" : "0.5rem",
                              opacity: index === currentLine ? 1 : 0.8,
                              transform:
                                index === currentLine
                                  ? "translateX(0)"
                                  : "translateX(-10px)",
                              transition: "all 0.3s ease",
                              color:
                                line.includes("FADE IN") ||
                                line.includes("EXT.") ||
                                line.includes("INT.")
                                  ? "#fbbf24"
                                  : line.includes("(") && line.includes(")")
                                  ? "#a78bfa"
                                  : line === line.toUpperCase() &&
                                    line.length > 0
                                  ? "#f472b6"
                                  : "white",
                            }}
                          >
                            {displayText || "\u00A0"}
                            {showCursor && (
                              <span
                                style={{
                                  borderRight: "2px solid #ed5fff",
                                  animation: "blink 1s infinite",
                                  marginLeft: "2px",
                                }}
                              >
                                |
                              </span>
                            )}
                          </div>
                        );
                      })
                  : // Original line-by-line rendering
                    scripts[selectedScript].lines
                      .slice(0, currentLine)
                      .map((line, index) => (
                        <div
                          key={index}
                          style={{
                            marginBottom: line === "" ? "1rem" : "0.5rem",
                            opacity: index === currentLine - 1 ? 1 : 0.8,
                            transform:
                              index === currentLine - 1
                                ? "translateX(0)"
                                : "translateX(-10px)",
                            transition: "all 0.3s ease",
                            color:
                              line.includes("FADE IN") ||
                              line.includes("EXT.") ||
                              line.includes("INT.")
                                ? "#fbbf24"
                                : line.includes("(") && line.includes(")")
                                ? "#a78bfa"
                                : line === line.toUpperCase() && line.length > 0
                                ? "#f472b6"
                                : "white",
                          }}
                        >
                          {line || "\u00A0"}
                          {index === currentLine - 1 && isTypewriterActive && (
                            <span
                              style={{
                                borderRight: "2px solid #ed5fff",
                                animation: "blink 1s infinite",
                                marginLeft: "2px",
                              }}
                            >
                              |
                            </span>
                          )}
                        </div>
                      ))}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div
            style={{
              marginTop: "1.5rem",
              background: "rgba(255, 255, 255, 0.1)",
              borderRadius: "9999px",
              height: "0.5rem",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${
                  (currentLine / scripts[selectedScript].lines.length) * 100
                }%`,
                height: "100%",
                background: scripts[selectedScript].bgGradient,
                borderRadius: "9999px",
                transition: "width 0.3s ease",
              }}
            ></div>
          </div>

          {/* Script Info - Hidden in fullscreen for cleaner experience */}
          {!isFullscreen && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  window.innerWidth < 768
                    ? "1fr"
                    : "repeat(auto-fit, minmax(200px, 1fr))",
                gap: window.innerWidth < 768 ? "0.75rem" : "1rem",
                marginTop: window.innerWidth < 768 ? "1rem" : "2rem",
              }}
            >
              <div
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  padding: window.innerWidth < 768 ? "0.75rem" : "1rem",
                  borderRadius: "0.75rem",
                }}
              >
                <h4
                  style={{
                    color: "white",
                    fontWeight: "bold",
                    marginBottom: "0.5rem",
                  }}
                >
                  Personajes
                </h4>
                <div
                  style={{
                    display: "flex",
                    gap: "0.5rem",
                    flexWrap: "wrap",
                  }}
                >
                  {scripts[selectedScript].characters.map(
                    (character, index) => (
                      <span
                        key={index}
                        style={{
                          background: "rgba(237, 95, 255, 0.2)",
                          color: "#ed5fff",
                          padding: "0.25rem 0.5rem",
                          borderRadius: "0.5rem",
                          fontSize: "0.875rem",
                        }}
                      >
                        {character}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  padding: window.innerWidth < 768 ? "0.75rem" : "1rem",
                  borderRadius: "0.75rem",
                }}
              >
                <h4
                  style={{
                    color: "white",
                    fontWeight: "bold",
                    marginBottom: "0.5rem",
                  }}
                >
                  Estado del Proyecto
                </h4>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <div
                    style={{
                      width: "0.5rem",
                      height: "0.5rem",
                      borderRadius: "50%",
                      background:
                        scripts[selectedScript].status === "Finalizado"
                          ? "#22c55e"
                          : "#fbbf24",
                    }}
                  ></div>
                  <span
                    style={{
                      color: "white",
                      fontSize: "0.875rem",
                    }}
                  >
                    {scripts[selectedScript].status} •{" "}
                    {scripts[selectedScript].pages} páginas
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Call to Action - Hidden in fullscreen */}
        {!isFullscreen && (
          <div
            style={{
              textAlign: "center",
              marginTop: window.innerWidth < 768 ? "2rem" : "4rem",
            }}
          >
            <button
              className="btn-primary mb-8"
              style={{
                fontSize: window.innerWidth < 768 ? "1rem" : "1.125rem",
                padding:
                  window.innerWidth < 768 ? "0.75rem 1.5rem" : "1rem 2rem",
              }}
            >
              Ver Portfolio Completo
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default GuionesShowcase;
