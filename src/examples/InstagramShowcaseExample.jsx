import InstagramShowcase from '../components/InstagramShowcase'

// Example of how to use InstagramShowcase with custom posts and channels
const InstagramShowcaseExample = () => {
  // Custom posts with different channels for each photo
  const customPosts = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=400&fit=crop&crop=center",
      caption: "Behind the scenes de mi último cortometraje 🎬✨ #Filmmaking #BehindTheScenes",
      likes: "1,245",
      comments: "89",
      channel: "juli_audiovisual" // Main channel
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=400&fit=crop&crop=center",
      caption: "Escribiendo nuevas historias que conecten con el alma 📝💫 #Screenwriting #CreativeProcess",
      likes: "2,156",
      comments: "134",
      channel: "juli_creative" // Creative process channel
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=400&fit=crop&crop=center",
      caption: "Set de grabación: donde la magia cobra vida 🎭🌟 #FilmSet #MovieMaking",
      likes: "1,876",
      comments: "97",
      channel: "juli_behind_scenes" // Behind the scenes channel
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=400&fit=crop&crop=center",
      caption: "Colaboración increíble con el equipo creativo 🤝🎨 #Teamwork #CreativeCollaboration",
      likes: "1,543",
      comments: "76",
      channel: "juli_collaborations" // Collaborations channel
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop&crop=center",
      caption: "Inspiración nocturna para el próximo guión 🌙📖 #WritingLife #Inspiration",
      likes: "1,987",
      comments: "112",
      channel: "juli_writing" // Writing-focused channel
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=400&fit=crop&crop=center",
      caption: "Festival de cine: presentando mi trabajo 🏆🎪 #FilmFestival #Achievement",
      likes: "2,345",
      comments: "156",
      channel: "juli_achievements" // Achievements channel
    }
  ]

  return (
    <div>
      {/* Example 1: Using default posts and settings (auto-scroll enabled, 4 second interval) */}
      <InstagramShowcase />

      {/* Example 2: Using custom posts with different channels */}
      <InstagramShowcase
        posts={customPosts}
        defaultChannel="juli_audiovisual"
        instagramUrl="https://instagram.com/juli_audiovisual"
      />

      {/* Example 3: Using custom posts with different default channel and URL */}
      <InstagramShowcase
        posts={customPosts}
        defaultChannel="juli_creative"
        instagramUrl="https://instagram.com/juli_creative"
      />

      {/* Example 4: Auto-scroll disabled (manual navigation only) */}
      <InstagramShowcase
        posts={customPosts}
        autoScrollEnabled={false}
      />

      {/* Example 5: Faster auto-scroll (2 seconds interval) */}
      <InstagramShowcase
        posts={customPosts}
        autoScrollInterval={2000}
      />

      {/* Example 6: Slower auto-scroll (8 seconds interval) */}
      <InstagramShowcase
        posts={customPosts}
        autoScrollInterval={8000}
      />

      {/* Example 7: Custom configuration with disabled auto-scroll and custom channel */}
      <InstagramShowcase
        posts={customPosts}
        defaultChannel="juli_behind_scenes"
        instagramUrl="https://instagram.com/juli_behind_scenes"
        autoScrollEnabled={false}
      />

      {/* Example 8: Auto-scroll without pause on hover */}
      <InstagramShowcase
        posts={customPosts}
        autoScrollInterval={2000}
        pauseOnHover={false}
      />

      {/* Example 9: Fast auto-scroll with hover pause disabled */}
      <InstagramShowcase
        posts={customPosts}
        autoScrollInterval={1000}
        pauseOnHover={false}
      />
    </div>
  )
}

export default InstagramShowcaseExample
