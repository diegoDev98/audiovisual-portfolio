import { useState, useEffect, useRef } from 'react'

const PhoneCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const carouselRef = useRef(null)

  const projects = [
    {
      id: 1,
      title: "Campaña EcoVida",
      category: "Marketing Digital",
      image: "🌱",
      color: "#22c55e",
      bgGradient: "linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)",
      description: "Estrategia de contenido sostenible",
      metrics: "2M+ visualizaciones"
    },
    {
      id: 2,
      title: "Cortometraje Reflejos",
      category: "Audiovisual",
      image: "🎬",
      color: "#8b5cf6",
      bgGradient: "linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)",
      description: "Drama sobre identidad personal",
      metrics: "3 festivales internacionales"
    },
    {
      id: 3,
      title: "Serie Generación Z",
      category: "Guiones",
      image: "📱",
      color: "#ec4899",
      bgGradient: "linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)",
      description: "6 episodios sobre juventud digital",
      metrics: "500K+ reproducciones"
    },
    {
      id: 4,
      title: "Documental Voces",
      category: "Investigación",
      image: "🎤",
      color: "#f97316",
      bgGradient: "linear-gradient(135deg, #fed7aa 0%, #fdba74 100%)",
      description: "Tradiciones culturales urbanas",
      metrics: "Premio del público"
    },
    {
      id: 5,
      title: "TechStart Campaign",
      category: "Startup",
      image: "🚀",
      color: "#06b6d4",
      bgGradient: "linear-gradient(135deg, #cffafe 0%, #a5f3fc 100%)",
      description: "Lanzamiento tecnológico millennial",
      metrics: "300% ROI"
    }
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.3 }
    )

    if (carouselRef.current) {
      observer.observe(carouselRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % projects.length)
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [isVisible, projects.length])

  const handleDotClick = (index) => {
    setCurrentSlide(index)
  }

  return (
    <section
      ref={carouselRef}
      style={{
        minHeight: '100vh',
        padding: '5rem 1.5rem',
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        left: '-20%',
        width: '140%',
        height: '200%',
        background: 'radial-gradient(circle, rgba(237, 95, 255, 0.1) 0%, transparent 70%)',
        animation: 'float 6s ease-in-out infinite'
      }}></div>

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: window.innerWidth >= 1024 ? '1fr 1fr' : '1fr',
        gap: '4rem',
        alignItems: 'center'
      }}>
        {/* Content Side */}
        <div style={{
          color: 'white',
          order: window.innerWidth >= 1024 ? 1 : 2
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 'bold',
            marginBottom: '1.5rem',
            background: 'linear-gradient(135deg, #ed5fff 0%, #f97316 50%, #22c55e 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent'
          }}>
            Proyectos Destacados
          </h2>

          <p style={{
            fontSize: '1.25rem',
            marginBottom: '3rem',
            opacity: 0.9,
            lineHeight: 1.7
          }}>
            Explora mi trabajo a través de una experiencia visual inmersiva.
            Cada proyecto cuenta una historia única de creatividad y profesionalismo.
          </p>

          {/* Project Info */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '1.5rem',
            padding: '2rem',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '1rem'
            }}>
              <div style={{
                fontSize: '2rem',
                background: projects[currentSlide].bgGradient,
                padding: '0.75rem',
                borderRadius: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {projects[currentSlide].image}
              </div>
              <div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  marginBottom: '0.25rem'
                }}>
                  {projects[currentSlide].title}
                </h3>
                <span style={{
                  color: projects[currentSlide].color,
                  fontWeight: '500'
                }}>
                  {projects[currentSlide].category}
                </span>
              </div>
            </div>

            <p style={{
              marginBottom: '1rem',
              opacity: 0.9
            }}>
              {projects[currentSlide].description}
            </p>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: projects[currentSlide].color,
              fontWeight: '500'
            }}>
              <span>📊</span>
              {projects[currentSlide].metrics}
            </div>
          </div>

          {/* Dots Navigation */}
          <div style={{
            display: 'flex',
            gap: '0.75rem',
            marginTop: '2rem',
            justifyContent: 'center'
          }}>
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                style={{
                  width: currentSlide === index ? '2rem' : '0.75rem',
                  height: '0.75rem',
                  borderRadius: '9999px',
                  border: 'none',
                  background: currentSlide === index
                    ? 'linear-gradient(135deg, #ed5fff 0%, #f97316 100%)'
                    : 'rgba(255, 255, 255, 0.3)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </div>
        </div>

        {/* iPhone Mockup Side */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          order: window.innerWidth >= 1024 ? 2 : 1
        }}>
          <div style={{
            position: 'relative',
            transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.9)',
            opacity: isVisible ? 1 : 0,
            transition: 'all 0.8s ease'
          }}>
            {/* iPhone Frame */}
            <div style={{
              width: '300px',
              height: '600px',
              background: 'linear-gradient(145deg, #1a1a1a 0%, #2d2d2d 100%)',
              borderRadius: '3rem',
              padding: '1rem',
              position: 'relative',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
            }}>
              {/* Screen */}
              <div style={{
                width: '100%',
                height: '100%',
                background: '#000',
                borderRadius: '2.5rem',
                overflow: 'hidden',
                position: 'relative'
              }}>
                {/* Status Bar */}
                <div style={{
                  height: '2.5rem',
                  background: 'linear-gradient(135deg, #1f2937 0%, #374151 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0 1rem',
                  fontSize: '0.75rem',
                  color: 'white',
                  fontWeight: '500'
                }}>
                  <span>11:11 AM</span>
                  <span>100% 🔋</span>
                </div>

                {/* App Header */}
                <div style={{
                  background: 'white',
                  padding: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <h4 style={{
                    fontSize: '1.25rem',
                    fontWeight: 'bold',
                    color: '#1f2937'
                  }}>
                    Portfolio Juli
                  </h4>
                  <div style={{
                    display: 'flex',
                    gap: '0.5rem'
                  }}>
                    <span>❤️</span>
                    <span>💬</span>
                    <span>📤</span>
                  </div>
                </div>

                {/* Content Area */}
                <div style={{
                  background: projects[currentSlide].bgGradient,
                  height: 'calc(100% - 5.5rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '2rem 1rem',
                  position: 'relative',
                  transition: 'all 0.5s ease'
                }}>
                  <div style={{
                    fontSize: '4rem',
                    marginBottom: '1rem',
                    animation: 'bounce 2s infinite'
                  }}>
                    {projects[currentSlide].image}
                  </div>

                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: 'bold',
                    color: '#1f2937',
                    textAlign: 'center',
                    marginBottom: '0.5rem'
                  }}>
                    {projects[currentSlide].title}
                  </h3>

                  <p style={{
                    color: '#4b5563',
                    textAlign: 'center',
                    fontSize: '0.875rem',
                    marginBottom: '1rem'
                  }}>
                    {projects[currentSlide].description}
                  </p>

                  <div style={{
                    background: 'rgba(255, 255, 255, 0.8)',
                    padding: '0.5rem 1rem',
                    borderRadius: '1rem',
                    fontSize: '0.75rem',
                    fontWeight: '500',
                    color: projects[currentSlide].color
                  }}>
                    {projects[currentSlide].metrics}
                  </div>

                  {/* Floating elements */}
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    width: '2rem',
                    height: '2rem',
                    background: 'rgba(255, 255, 255, 0.3)',
                    borderRadius: '50%',
                    animation: 'float 3s ease-in-out infinite'
                  }}></div>

                  <div style={{
                    position: 'absolute',
                    bottom: '2rem',
                    left: '1rem',
                    width: '1.5rem',
                    height: '1.5rem',
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '50%',
                    animation: 'float 4s ease-in-out infinite reverse'
                  }}></div>
                </div>
              </div>

              {/* Home Indicator */}
              <div style={{
                position: 'absolute',
                bottom: '0.5rem',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '8rem',
                height: '0.25rem',
                background: '#666',
                borderRadius: '9999px'
              }}></div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% { transform: translate3d(0,0,0); }
          40%, 43% { transform: translate3d(0, -30px, 0); }
          70% { transform: translate3d(0, -15px, 0); }
          90% { transform: translate3d(0, -4px, 0); }
        }
      `}</style>
    </section>
  )
}

export default PhoneCarousel
