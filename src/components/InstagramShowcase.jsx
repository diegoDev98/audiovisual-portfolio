import { useState, useEffect, useRef, useCallback } from 'react'

/**
 * InstagramShowcase Component
 *
 * A responsive Instagram-style carousel with phone mockup and mobile navigation
 *
 * Props:
 * @param {Array} posts - Array of post objects with id, image, caption, likes, comments, channel
 * @param {string} defaultChannel - Default Instagram channel name to display
 * @param {string} instagramUrl - Instagram profile URL (for future use)
 * @param {boolean} autoScrollEnabled - Enable/disable automatic scrolling (default: true)
 * @param {number} autoScrollInterval - Auto-scroll interval in milliseconds (default: 4000)
 * @param {boolean} pauseOnHover - Pause auto-scroll on hover (default: true)
 *
 * Features:
 * - Auto-scroll with configurable interval and enable/disable option
 * - Mobile navigation arrows (< and >) for screens < 768px
 * - Phone mockup with sliding animations
 * - Click-to-navigate functionality on posts and dots
 * - Pause on hover functionality
 * - Responsive design with blur effects
 * - Dot navigation for manual control
 */
const InstagramShowcase = ({
  posts = null,
  defaultChannel = "juli_audiovisual",
  instagramUrl = "https://instagram.com/juli_audiovisual",
  autoScrollEnabled = true, // Enable/disable auto-scroll
  autoScrollInterval = 4000, // Auto-scroll interval in milliseconds (4 seconds default)
  pauseOnHover = true // Pause auto-scroll on hover (default: true)
}) => {
  // Generate profile avatar image for each post
  const getProfileAvatar = (postId) => {
    const profileImages = [
      "https://images.unsplash.com/photo-1494790108755-2616b9c5e8e1?w=150&h=150&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=150&h=150&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=150&h=150&fit=crop&crop=face"
    ]

    // Use postId to get consistent profile image for each post
    const imageIndex = (postId || 0) % profileImages.length
    return profileImages[imageIndex]
  }
  const [currentPost, setCurrentPost] = useState(0)
  const [displayedPost, setDisplayedPost] = useState(0) // For stable UI display
  const [isVisible, setIsVisible] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [scrollDirection, setScrollDirection] = useState('right') // 'left' or 'right'
  const [isMobile, setIsMobile] = useState(false)
  const sectionRef = useRef(null)
  const scrollContainerRef = useRef(null)

  // Default Instagram posts data with channel information
  const defaultInstagramPosts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=400&fit=crop&crop=center",
      caption: "Behind the scenes de mi último cortometraje 🎬✨ #Filmmaking #BehindTheScenes",
      likes: "1,245",
      comments: "89",
      channel: "test1"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=400&fit=crop&crop=center",
      caption: "Escribiendo nuevas historias que conecten con el alma 📝💫 #Screenwriting #CreativeProcess",
      likes: "2,156",
      comments: "134",
      channel: "test2"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=400&fit=crop&crop=center",
      caption: "Set de grabación: donde la magia cobra vida 🎭🌟 #FilmSet #MovieMaking",
      likes: "1,876",
      comments: "97",
      channel: "tes3"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=400&fit=crop&crop=center",
      caption: "Colaboración increíble con el equipo creativo 🤝🎨 #Teamwork #CreativeCollaboration",
      likes: "1,543",
      comments: "76",
      channel: "juli_behind_scenes"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop&crop=center",
      caption: "Inspiración nocturna para el próximo guión 🌙📖 #WritingLife #Inspiration",
      likes: "1,987",
      comments: "112",
      channel: "test4"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=400&fit=crop&crop=center",
      caption: "Festival de cine: presentando mi trabajo 🏆🎪 #FilmFestival #Achievement",
      likes: "2,345",
      comments: "156",
      channel: "test5"
    }
  ]

  // Use provided posts or default posts
  const instagramPosts = posts || defaultInstagramPosts

  // Intersection Observer for visibility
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

  const scrollToPost = useCallback((index) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current
      const itemWidth = 283 // Fixed width for each item (250px + 20px gap)

      // Determine direction based on target index
      const direction = index > currentPost ? 'right' : 'left'

      // Update direction and scroll
      setScrollDirection(direction)
      container.scrollTo({
        left: index * itemWidth,
        behavior: 'smooth'
      })
      setCurrentPost(index)
      setDisplayedPost(index) // Update displayed post immediately for programmatic scrolling
    }
  }, [currentPost])

  // Auto-scroll functionality
  useEffect(() => {
    if (!autoScrollEnabled || !isVisible || isPaused) return

    const interval = setInterval(() => {
      setCurrentPost(prev => {
        const nextIndex = (prev + 1) % instagramPosts.length
        scrollToPost(nextIndex)
        setDisplayedPost(nextIndex) // Update displayed post for auto-scroll
        return nextIndex
      })
    }, autoScrollInterval)

    return () => clearInterval(interval)
  }, [autoScrollEnabled, autoScrollInterval, isVisible, isPaused, instagramPosts.length, scrollToPost])

  // Mobile detection
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    // Set initial value
    handleResize()

    // Add event listener
    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Navigation functions for mobile arrows
  const goToPrevious = () => {
    const prevIndex = currentPost === 0 ? instagramPosts.length - 1 : currentPost - 1
    scrollToPost(prevIndex)
  }

  const goToNext = () => {
    const nextIndex = (currentPost + 1) % instagramPosts.length
    scrollToPost(nextIndex)
  }

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => {
        if (pauseOnHover) {
          setIsPaused(true)
        }
      }}
      onMouseLeave={() => {
        if (pauseOnHover) {
          setIsPaused(false)
        }
      }}
      style={{
        minHeight: '100vh',
        padding: '7rem 0',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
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
        right: '-20%',
        width: '140%',
        height: '200%',
        background: 'radial-gradient(circle, rgba(240, 147, 251, 0.2) 0%, transparent 70%)',
        animation: 'float 8s ease-in-out infinite reverse'
      }}></div>

      <div style={{

        margin: '0 auto',
        width: '100%',
        textAlign: 'center'
      }}>
        {/* Header */}
        <div style={{
          marginBottom: '4rem',
          color: 'white'
        }}>

          <p style={{
            fontSize: '1.25rem',
            marginBottom: '2rem',
            opacity: 0.9,
            lineHeight: 1.6,
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Descubre el proceso creativo detrás de cada proyecto, momentos únicos del set
            y la inspiración que impulsa mis historias.
          </p>
        </div>

        {/* Main carousel container with phone in center */}
        <div style={{
          position: 'relative',
          height: '600px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '3rem'
        }}>
          {/* Horizontal scroll container */}
          <div
            ref={scrollContainerRef}
            style={{
              position: 'absolute',
              top: '50%',
              left: '0',
              right: '0',
              transform: 'translateY(-50%)',
              display: 'flex',
              gap: '2rem',
              overflowX: 'hidden', // Hide overflow since we're not allowing manual scrolling
              paddingLeft: '50%',
              paddingRight: '50%',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              zIndex: 2 // Base z-index for the container
            }}
            className="hide-scrollbar"
          >
            {instagramPosts.map((post, index) => {
              const distanceFromCenter = Math.abs(index - currentPost)
              const isInPhone = distanceFromCenter === 0
              const isNextToPhone = distanceFromCenter === 1
              const relativePosition = index - currentPost // -1 = left, 0 = center, 1 = right

              // Show the current post behind the phone with reduced opacity and scale
              const scale = isInPhone ? 0.7 : isNextToPhone ? 0.9 : 0.8
              const opacity = isInPhone ? 0.3 : isNextToPhone ? 1 : 0.7
              const zIndex = isInPhone ? -1 : isNextToPhone ? 2 : 1 // Phone post goes behind (negative), adjacent posts go in front

              // Calculate transform for sliding animation
              let translateX = '0%'
              if (relativePosition < 0) {
                // Images to the left of phone
                translateX = `${(relativePosition + 1) * 20}%`
              } else if (relativePosition > 0) {
                // Images to the right of phone
                translateX = `${(relativePosition - 1) * 20}%`
              }

              return (
                <div
                  key={post.id}
                  onClick={() => scrollToPost(index)}
                  style={{
                    minWidth: '250px',
                    width: '250px',
                    height: '250px',
                    borderRadius: '1.5rem',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: `scale(${scale}) translateX(${translateX}) translateY(${isInPhone ? '20px' : isNextToPhone ? '-10px' : '0px'})`,
                    opacity: opacity,
                    border: isInPhone
                      ? '3px solid rgba(255, 255, 255, 0.3)'
                      : isNextToPhone
                        ? '4px solid rgba(255, 255, 255, 0.9)'
                        : '3px solid rgba(255, 255, 255, 0.6)',
                    boxShadow: isInPhone
                      ? '0 10px 30px rgba(0, 0, 0, 0.2)'
                      : '',
                    position: 'relative',
                    zIndex: zIndex
                  }}
                >
                  <img
                    src={post.image}
                    alt={post.caption}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'all 0.3s ease'
                    }}
                  />

                  {/* Sliding animation overlay */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: isInPhone
                      ? 'rgba(0, 0, 0, 0.4)' // Darker overlay for phone post
                      : isNextToPhone
                        ? 'linear-gradient(45deg, rgba(240, 147, 251, 0.1), rgba(102, 126, 234, 0.1))'
                        : 'rgba(0, 0, 0, 0.2)',
                    transition: 'all 0.3s ease',
                    pointerEvents: 'none'
                  }} />

                  {/* Active post indicator for posts next to phone */}
                  {isNextToPhone && (
                    <div style={{
                      position: 'absolute',
                      top: '15px',
                      right: '15px',
                      width: '25px',
                      height: '25px',
                      borderRadius: '50%',
                      background: 'linear-gradient(45deg, #f093fb 0%, #f5576c 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '14px',
                      animation: 'pulse 2s infinite'
                    }}>
                      ✨
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Left blur overlay */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '0',
            transform: 'translateY(-50%)',
            width: '16px',
            height: '200px',
            backdropFilter: 'blur(4px)',
            zIndex: 4,
            pointerEvents: 'none',
            borderTopRightRadius:'24px',
            borderBottomRightRadius:'24px'
          }} />



          {/* Right blur overlay */}
          <div style={{
            position: 'absolute',
            top: '50%',
            right: '0',
            transform: 'translateY(-50%)',
            width: '16px',
            height: '200px',
            backdropFilter: 'blur(4px)',
            zIndex: 4,
            pointerEvents: 'none',
            borderTopLeftRadius:'24px',
            borderBottomLeftRadius:'24px'
          }} />

          {/* Phone Mockup in Center */}
          <div style={{
            position: 'relative',
            zIndex: 3, // Phone sits above the scroll container (z:2) and its posts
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
                  background: '#000',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.8rem',
                  fontWeight: '600'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <div style={{ display: 'flex', gap: '1px' }}>
                      <div style={{ width: '3px', height: '3px', background: 'white', borderRadius: '50%' }}></div>
                      <div style={{ width: '3px', height: '3px', background: 'white', borderRadius: '50%' }}></div>
                      <div style={{ width: '3px', height: '3px', background: 'white', borderRadius: '50%' }}></div>
                    </div>
                    <span style={{ marginLeft: '0.25rem' }}>Verizon</span>
                  </div>
                  <div>11:11 a.m.</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <span>100%</span>
                    <div style={{
                      width: '20px',
                      height: '10px',
                      border: '1px solid white',
                      borderRadius: '2px',
                      position: 'relative'
                    }}>
                      <div style={{
                        width: '100%',
                        height: '100%',
                        background: 'white',
                        borderRadius: '1px'
                      }}></div>
                      <div style={{
                        position: 'absolute',
                        right: '-2px',
                        top: '2px',
                        width: '1px',
                        height: '4px',
                        background: 'white',
                        borderRadius: '0 1px 1px 0'
                      }}></div>
                    </div>
                  </div>
                </div>

                {/* Instagram Header */}
                <div style={{
                  background: 'white',
                  padding: '0.75rem 1rem',
                  borderBottom: '1px solid #dbdbdb'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '0.75rem'
                  }}>
                    <div style={{
                      fontSize: '1.5rem',
                      fontWeight: 'bold',
                      fontFamily: 'cursive',
                      color: '#262626'
                    }}>Instagram</div>
                    <div style={{
                      display: 'flex',
                      gap: '1rem',
                      alignItems: 'center'
                    }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2">
                        <line x1="12" y1="5" x2="12" y2="19"/>
                        <line x1="5" y1="12" x2="19" y2="12"/>
                      </svg>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                      </svg>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                      </svg>
                    </div>
                  </div>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <img
                      src={getProfileAvatar(instagramPosts[displayedPost]?.id)}
                      alt="Profile"
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '2px solid transparent',
                        background: 'linear-gradient(45deg, #f093fb, #f5576c)',
                        padding: '1px'
                      }}
                    />
                    <div>
                      <div style={{
                        fontWeight: 'bold',
                        fontSize: '0.85rem',
                        color: '#262626'
                      }}>{instagramPosts[displayedPost]?.channel || defaultChannel}</div>
                    </div>
                    <div style={{ marginLeft: 'auto' }}>
                      <span style={{ fontSize: '1rem' }}>⋯</span>
                    </div>
                  </div>
                </div>

                {/* Current Post Display */}
                <div style={{
                  position: 'relative',
                  height: 'calc(100% - 180px)', // Adjusted for header and footer
                  overflow: 'hidden',
                  background: 'white'
                }}>
                  {/* Sliding animation container for phone images */}
                  <div style={{
                    position: 'relative',
                    width: '100%',
                    height: '270px'
                  }}>
                    {instagramPosts.map((post, index) => {
                      let transform = 'translateX(100%) scale(0.9)' // Default: coming from right
                      let opacity = 0
                      if (index === currentPost) {
                        transform = 'translateX(0%) scale(1)' // Current: centered
                        opacity = 1
                      } else if (scrollDirection === 'right') {
                        // Scrolling right: previous images go left, next images come from right

                        transform = index < currentPost
                          ? 'translateX(-100%) scale(0.9)'
                          : 'translateX(100%) scale(0.9)'
                        opacity = 0
                      } else {
                        // Scrolling left: previous images come from right, next images go left
                        transform = index < currentPost
                          ? 'translateX(-100%) scale(0.9)'
                          : 'translateX(100%) scale(0.9)'
                        opacity = 0
                      }

                      return (
                        <img
                          key={`phone-${post.id}`}
                          src={post.image}
                          alt={post.caption}
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            transform: transform,
                            opacity: opacity,
                            zIndex: index === currentPost ? 2 : 1
                          }}
                        />
                      )
                    })}
                  </div>

                  {/* Phone screen overlay effect */}
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(135deg, rgba(240, 147, 251, 0.05) 0%, rgba(102, 126, 234, 0.05) 100%)',
                    pointerEvents: 'none',
                    zIndex: 3
                  }} />

                  {/* Instagram post overlay */}
                  <div style={{
                    position: 'absolute',
                    bottom: 50,
                    left: 0,
                    right: 0,
                    background: 'white',
                    padding: '0.75rem',
                    borderTop: '1px solid #efefef'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',

                    }}>
                      <div style={{
                        display: 'flex',
                        gap: '1rem',
                        alignItems: 'center'
                      }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#ed4956" stroke="#ed4956" strokeWidth="2">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                        </svg>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2">
                          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                        </svg>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2">
                          <line x1="22" y1="2" x2="11" y2="13"/>
                          <polygon points="22,2 15,22 11,13 2,9 22,2"/>
                        </svg>
                      </div>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2">
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
                      </svg>
                    </div>
                    <div style={{
                      fontSize: '0.6rem',
                      color: '#262626',
                      fontWeight: '600',
                      marginBottom: '0.25rem',
                      textAlign:'left'
                    }}>
                      {instagramPosts[displayedPost]?.likes} likes
                    </div>

                  </div>
                </div>

                {/* Instagram Footer Navigation */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'white',
                  borderTop: '1px solid #dbdbdb',
                  padding: '0.75rem 0',
                  display: 'flex',
                  justifyContent: 'space-around',
                  alignItems: 'center'
                }}>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                  }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#262626">
                      <path d="M9.005 16.545a2.997 2.997 0 012.997-2.997A2.997 2.997 0 0115 16.545V22h7V9.005L12 2 2 9.005V22h7.005z" fill="#262626"/>
                    </svg>
                  </div>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                  }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8e8e8e" strokeWidth="2">
                      <circle cx="11" cy="11" r="8"/>
                      <path d="m21 21-4.35-4.35"/>
                    </svg>
                  </div>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                  }}>
                    <div style={{
                      width: '24px',
                      height: '24px',
                      border: '2px solid #8e8e8e',
                      borderRadius: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#8e8e8e">
                        <path d="M2.016 7.016v9.984l6.984-4.992z"/>
                        <path d="M21.984 7.016v9.984l-6.984-4.992z"/>
                        <path d="M12 2.016c5.531 0 9.984 4.453 9.984 9.984s-4.453 9.984-9.984 9.984-9.984-4.453-9.984-9.984 4.453-9.984 9.984-9.984z"/>
                      </svg>
                    </div>
                  </div>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                  }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8e8e8e" strokeWidth="2">
                      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                      <line x1="3" y1="6" x2="21" y2="6"/>
                      <path d="M16 10a4 4 0 01-8 0"/>
                    </svg>
                  </div>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center'
                  }}>
                    <img
                      src="https://images.unsplash.com/photo-1445053023192-8d45cb66099d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                      alt="Your Profile"
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '2px solid transparent',
                        
                        padding: '1px'
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Phone details */}
              <div style={{
                position: 'absolute',
                top: '0.5rem',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '60px',
                height: '6px',
                background: '#333',
                borderRadius: '3px'
              }}></div>
            </div>
          </div>

          {/* Mobile Navigation Arrows */}
          {isMobile && (
            <>
              {/* Left Arrow */}
              <button
                onClick={goToPrevious}
                style={{
                  position: 'absolute',
                  left: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontSize: '1.5rem',
                  color: '#667eea',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.3s ease',
                  zIndex: 10,
                  fontWeight: 'bold'
                }}
                onMouseDown={(e) => {
                  e.target.style.transform = 'translateY(-50%) scale(0.95)'
                }}
                onMouseUp={(e) => {
                  e.target.style.transform = 'translateY(-50%) scale(1)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(-50%) scale(1)'
                }}
              >
                ‹
              </button>

              {/* Right Arrow */}
              <button
                onClick={goToNext}
                style={{
                  position: 'absolute',
                  right: '1rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontSize: '1.5rem',
                  color: '#667eea',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.3s ease',
                  zIndex: 10,
                  fontWeight: 'bold'
                }}
                onMouseDown={(e) => {
                  e.target.style.transform = 'translateY(-50%) scale(0.95)'
                }}
                onMouseUp={(e) => {
                  e.target.style.transform = 'translateY(-50%) scale(1)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(-50%) scale(1)'
                }}
              >
                ›
              </button>
            </>
          )}
        </div>

        {/* Post info and navigation */}
        <div style={{
          color: 'white',
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          {/* Post info */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '1rem',
            padding: '1.5rem',
            marginBottom: '2rem'
          }}>
            <p style={{
              fontSize: '1rem',
              marginBottom: '1rem',
              opacity: 0.9
            }}>
              {instagramPosts[displayedPost]?.caption}
            </p>
            <div style={{
              display: 'flex',
              gap: '1rem',
              fontSize: '0.9rem',
              opacity: 0.8,
              justifyContent: 'center'
            }}>
              <span>❤️ {instagramPosts[displayedPost]?.likes}</span>
              <span>💬 {instagramPosts[displayedPost]?.comments}</span>
            </div>
          </div>

          {/* Dots Navigation */}
          <div style={{
            display: 'flex',
            gap: '0.75rem',
            justifyContent: 'center',
            marginBottom: '2rem'
          }}>
            {instagramPosts.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToPost(index)}
                style={{
                  width: currentPost === index ? '2rem' : '0.75rem',
                  height: '0.75rem',
                  borderRadius: '9999px',
                  border: 'none',
                  background: currentPost === index
                    ? 'linear-gradient(135deg, #ffffff 0%, #f093fb 100%)'
                    : 'rgba(255, 255, 255, 0.4)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default InstagramShowcase
