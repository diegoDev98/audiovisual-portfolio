import { useState, useEffect, useRef } from 'react'

const Awards = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleAwardClick = () => {
    window.open('https://publicaciones.unpaz.edu.ar/OJS/index.php/ic/article/view/1841', '_blank')
  }

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        padding: '5rem 1.5rem',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f172a 100%)',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Animated background elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: '200px',
        height: '200px',
        background: 'linear-gradient(135deg, #ed5fff20, #f9731620)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite',
        opacity: 0.3
      }}></div>
      
      <div style={{
        position: 'absolute',
        bottom: '20%',
        right: '15%',
        width: '150px',
        height: '150px',
        background: 'linear-gradient(135deg, #f9731620, #ed5fff20)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite reverse',
        opacity: 0.2
      }}></div>

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%',
        textAlign: 'center'
      }}>
        {/* Section Title */}
        <div style={{
          marginBottom: '4rem',
          transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
          opacity: isVisible ? 1 : 0,
          transition: 'all 0.8s ease'
        }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 'bold',
            marginBottom: '1.5rem',
            color: 'white'
          }}>
            <span style={{
              background: 'linear-gradient(135deg, #ed5fff 0%, #f97316 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>Reconocimientos</span>
          </h2>
          <div style={{
            width: '6rem',
            height: '0.25rem',
            background: 'linear-gradient(135deg, #ed5fff 0%, #f97316 100%)',
            margin: '0 auto',
            borderRadius: '9999px'
          }}></div>
        </div>

        {/* Award Card */}
        <div style={{
          transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
          opacity: isVisible ? 1 : 0,
          transition: 'all 0.8s ease 0.3s'
        }}>
          <div
            onClick={handleAwardClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
              maxWidth: '800px',
              margin: '0 auto',
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              borderRadius: '2rem',
              padding: window.innerWidth < 768 ? '2rem' : '3rem',
              cursor: 'pointer',
              transition: 'all 0.4s ease',
              transform: isHovered ? 'translateY(-10px) scale(1.02)' : 'translateY(0) scale(1)',
              boxShadow: isHovered 
                ? '0 25px 50px rgba(237, 95, 255, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.2)'
                : '0 10px 30px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Animated shine effect */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: '-100%',
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
              animation: isHovered ? 'shine 1.5s ease-in-out' : 'none',
              pointerEvents: 'none'
            }}></div>

            {/* Award Icon */}
            <div style={{
              fontSize: 'clamp(4rem, 8vw, 6rem)',
              marginBottom: '1.5rem',
              animation: isHovered ? 'bounce 0.6s ease-in-out' : 'none'
            }}>
              🏆
            </div>

            {/* Award Title */}
            <h3 style={{
              fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '1rem',
              lineHeight: 1.2
            }}>
              Publicación Académica
            </h3>

            {/* Award Description */}
            <p style={{
              fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
              color: 'rgba(255, 255, 255, 0.8)',
              marginBottom: '2rem',
              lineHeight: 1.6,
              maxWidth: '600px',
              margin: '0 auto 2rem auto'
            }}>
              Artículo académico publicado en la revista científica de la Universidad Nacional de José C. Paz
            </p>

            {/* Publication Details */}
            <div style={{
              display: 'flex',
              flexDirection: window.innerWidth < 768 ? 'column' : 'row',
              justifyContent: 'center',
              alignItems: 'center',
              gap: window.innerWidth < 768 ? '1rem' : '2rem',
              marginBottom: '2rem'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '0.9rem'
              }}>
                <span>📚</span>
                <span>Revista Académica</span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '0.9rem'
              }}>
                <span>🎓</span>
                <span>UNPAZ</span>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '0.9rem'
              }}>
                <span>🔗</span>
                <span>Acceso Abierto</span>
              </div>
            </div>

            {/* Call to Action */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'linear-gradient(135deg, #ed5fff 0%, #f97316 100%)',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '9999px',
              fontWeight: '600',
              fontSize: '1rem',
              transition: 'all 0.3s ease',
              transform: isHovered ? 'scale(1.05)' : 'scale(1)'
            }}>
              <span>Ver Publicación</span>
              <span style={{
                transition: 'transform 0.3s ease',
                transform: isHovered ? 'translateX(5px)' : 'translateX(0)'
              }}>→</span>
            </div>
          </div>
        </div>

        {/* Additional decorative text */}
        <div style={{
          marginTop: '3rem',
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          opacity: isVisible ? 1 : 0,
          transition: 'all 0.8s ease 0.6s'
        }}>
          <p style={{
            color: 'rgba(255, 255, 255, 0.6)',
            fontSize: '1rem',
            fontStyle: 'italic'
          }}>
            Contribuyendo al conocimiento académico en el campo audiovisual
          </p>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes shine {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  )
}

export default Awards
