import { useState, useEffect, useRef } from 'react'

const About = () => {
  const [isVisible, setIsVisible] = useState(false)
  const aboutRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.3 }
    )

    if (aboutRef.current) {
      observer.observe(aboutRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={aboutRef}
      style={{
        minHeight: '100vh',
        padding: '5rem 1.5rem',
        background: 'linear-gradient(135deg, #faf5ff 0%, #fdf2f8 50%, #fff7ed 100%)',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{
          textAlign: 'center',
          marginBottom: '4rem',
          transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
          opacity: isVisible ? 1 : 0,
          transition: 'all 0.8s ease'
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 'bold',
            marginBottom: '1.5rem'
          }}>
            <span className="gradient-text">Sobre Mí</span>
          </h2>
          <div style={{
            width: '6rem',
            height: '0.25rem',
            background: 'linear-gradient(135deg, #ed5fff 0%, #f97316 100%)',
            margin: '0 auto',
            borderRadius: '9999px'
          }}></div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: window.innerWidth >= 768 ? '1fr 1fr' : '1fr',
          gap: '3rem',
          alignItems: 'center'
        }}>
          <div style={{
            transform: isVisible ? 'translateX(0)' : 'translateX(-50px)',
            opacity: isVisible ? 1 : 0,
            transition: 'all 0.8s ease 0.2s'
          }}>
            <p style={{
              fontSize: '1.125rem',
              color: '#374151',
              lineHeight: 1.75,
              marginBottom: '1.5rem'
            }}>
              Soy una <span style={{ fontWeight: '600', color: '#ed5fff' }}>Técnica en Producción Audiovisual </span>
              apasionada por el arte de contar historias. Mi especialidad son los
              <span style={{ fontWeight: '600', color: '#f97316' }}> guiones</span>, donde cada palabra
              tiene el poder de crear mundos y emociones.
            </p>

            <p style={{
              fontSize: '1.125rem',
              color: '#374151',
              lineHeight: 1.75,
              marginBottom: '2rem'
            }}>
              Con una personalidad vibrante y creativa, me especializo en transformar ideas en
              narrativas cautivadoras que conectan con las audiencias. Desde cortometrajes hasta
              campañas de marketing digital, cada proyecto es una oportunidad para crear algo único.
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1.5rem',
              marginTop: '2rem'
            }}>
              <div style={{
                textAlign: 'center',
                padding: '1.5rem',
                background: 'linear-gradient(135deg, #fef7ff 0%, #fce7f3 100%)',
                borderRadius: '1rem',
                transform: isVisible ? 'scale(1)' : 'scale(0.8)',
                opacity: isVisible ? 1 : 0,
                transition: 'all 0.6s ease 0.4s'
              }}>
                <div style={{
                  fontSize: '2rem',
                  fontWeight: 'bold',
                  color: '#ed5fff',
                  marginBottom: '0.5rem'
                }}>50+</div>
                <div style={{
                  fontSize: '0.875rem',
                  color: '#be185d',
                  fontWeight: '500'
                }}>Guiones Escritos</div>
              </div>
              <div style={{
                textAlign: 'center',
                padding: '1.5rem',
                background: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)',
                borderRadius: '1rem',
                transform: isVisible ? 'scale(1)' : 'scale(0.8)',
                opacity: isVisible ? 1 : 0,
                transition: 'all 0.6s ease 0.6s'
              }}>
                <div style={{
                  fontSize: '2rem',
                  fontWeight: 'bold',
                  color: '#f97316',
                  marginBottom: '0.5rem'
                }}>25+</div>
                <div style={{
                  fontSize: '0.875rem',
                  color: '#c2410c',
                  fontWeight: '500'
                }}>Proyectos Completados</div>
              </div>
            </div>
          </div>

          <div style={{
            position: 'relative',
            transform: isVisible ? 'translateX(0)' : 'translateX(50px)',
            opacity: isVisible ? 1 : 0,
            transition: 'all 0.8s ease 0.4s'
          }}>
            <div style={{
              position: 'relative',
              zIndex: 10,
              background: 'white',
              padding: '2rem',
              borderRadius: '1.5rem',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              transform: 'rotate(3deg)',
              transition: 'transform 0.5s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'rotate(0deg)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'rotate(3deg)'}
            >
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    width: '1rem',
                    height: '1rem',
                    background: '#ed5fff',
                    borderRadius: '50%'
                  }}></div>
                  <span style={{
                    fontWeight: '600',
                    color: '#1f2937'
                  }}>Especialidades</span>
                </div>

                <div style={{
                  marginLeft: '1.75rem'
                }}>
                  {[
                    { icon: '✍️', text: 'Guiones Originales' },
                    { icon: '🎬', text: 'Cortometrajes' },
                    { icon: '📱', text: 'Marketing Digital' },
                    { icon: '🎭', text: 'Desarrollo de Personajes' },
                    { icon: '📚', text: 'Narrativa Creativa' }
                  ].map((item, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.75rem',
                      transform: isVisible ? 'translateX(0)' : 'translateX(20px)',
                      opacity: isVisible ? 1 : 0,
                      transition: `all 0.5s ease ${0.6 + index * 0.1}s`
                    }}>
                      <span style={{ fontSize: '1.5rem' }}>{item.icon}</span>
                      <span style={{ color: '#374151' }}>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div style={{
              position: 'absolute',
              top: '-1rem',
              left: '-1rem',
              width: '5rem',
              height: '5rem',
              background: '#86efac',
              borderRadius: '50%',
              opacity: 0.6
            }} className="animate-pulse-slow"></div>
            <div style={{
              position: 'absolute',
              bottom: '-1rem',
              right: '-1rem',
              width: '4rem',
              height: '4rem',
              background: '#fbbf24',
              borderRadius: '50%',
              opacity: 0.6
            }} className="animate-pulse-slow"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
