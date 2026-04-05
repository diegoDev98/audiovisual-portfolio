import { useState } from 'react'
import ProjectCard from './ProjectCard'

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: "Campaña Digital - EcoVida",
      category: "Marketing Digital",
      description: "Estrategia de contenido y guiones para campaña de conciencia ambiental que alcanzó 2M de visualizaciones.",
      image: "🌱",
      color: "from-green-400 to-emerald-500",
      bgColor: "bg-green-50",
      tags: ["Copywriting", "Redes Sociales", "Storytelling"],
      metrics: ["2M+ visualizaciones", "85% engagement", "50K nuevos seguidores"]
    },
    {
      id: 2,
      title: "Cortometraje - Reflejos",
      category: "Cortometrajes",
      description: "Guión y dirección de cortometraje sobre identidad y autoaceptación. Seleccionado en 3 festivales.",
      image: "🎬",
      color: "from-purple-400 to-indigo-500",
      bgColor: "bg-purple-50",
      tags: ["Guión Original", "Dirección", "Drama"],
      metrics: ["3 festivales", "Premio Mejor Guión", "15min duración"]
    },
    {
      id: 3,
      title: "Serie Web - Generación Z",
      category: "Guiones",
      description: "Guiones para serie web de 6 episodios sobre jóvenes navegando la vida digital y real.",
      image: "📱",
      color: "from-pink-400 to-rose-500",
      bgColor: "bg-pink-50",
      tags: ["Serie Web", "Comedia Drama", "Juventud"],
      metrics: ["6 episodios", "500K+ views", "4.8/5 rating"]
    },
    {
      id: 4,
      title: "Documental - Voces del Barrio",
      category: "Cortometrajes",
      description: "Investigación y guión para documental sobre tradiciones culturales urbanas.",
      image: "🎤",
      color: "from-orange-400 to-red-500",
      bgColor: "bg-orange-50",
      tags: ["Documental", "Investigación", "Cultura"],
      metrics: ["20 entrevistas", "45min duración", "Premio Audiencia"]
    },
    {
      id: 5,
      title: "Campaña - TechStart",
      category: "Marketing Digital",
      description: "Narrativa y guiones para lanzamiento de startup tecnológica dirigida a millennials.",
      image: "🚀",
      color: "from-blue-400 to-cyan-500",
      bgColor: "bg-blue-50",
      tags: ["Startup", "Tech", "Millennials"],
      metrics: ["300% ROI", "1M+ impresiones", "25% conversión"]
    },
    {
      id: 6,
      title: "Cortometraje - Tiempo Perdido",
      category: "Cortometrajes",
      description: "Guión experimental sobre la percepción del tiempo en la era digital.",
      image: "⏰",
      color: "from-teal-400 to-green-500",
      bgColor: "bg-teal-50",
      tags: ["Experimental", "Filosofía", "Tiempo"],
      metrics: ["Festival Internacional", "Mención Especial", "12min duración"]
    }
  ]

  const categories = ["Todos", "Guiones", "Marketing Digital", "Cortometrajes"]
  const [selectedCategory, setSelectedCategory] = useState("Todos")

  const filteredProjects = selectedCategory === "Todos"
    ? projects
    : projects.filter(project => project.category === selectedCategory)

  return (
    <section style={{
      minHeight: '100vh',
      padding: '5rem 1.5rem',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        width: '100%'
      }}>
        <div className="text-center mb-20">
          <div className="relative">
            <h2 className="text-6xl font-bold mb-8 relative z-10">
              <span className="gradient-text">Otros Proyectos</span>
            </h2>
            {/* Decorative background text */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <span className="text-8xl font-black text-gray-300">PORTFOLIO</span>
            </div>
          </div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
            Explora mi trabajo en marketing digital, cortometrajes y otros proyectos audiovisuales
            que demuestran mi versatilidad creativa y pasión por contar historias.
          </p>
          <div className="flex items-center justify-center space-x-4">
            <div className="w-16 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"></div>
            <div className="w-3 h-3 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"></div>
            <div className="w-16 h-1 bg-gradient-to-r from-secondary-500 to-accent-500 rounded-full"></div>
          </div>
        </div>

        {/* Enhanced Category filter */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`group relative px-8 py-4 rounded-2xl font-semibold transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-xl shadow-primary-500/25 !text-black'
                  : 'bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-white hover:text-primary-600 shadow-lg border border-gray-200/50 text-black'
              }`}
            >
              <span className="relative z-10">{category}</span>
              {selectedCategory === category && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              )}
              {selectedCategory !== category && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              )}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Enhanced Call to action */}
        <div className="text-center mt-20">
          <div className="relative bg-gradient-to-br from-primary-500 via-secondary-500 to-accent-500 rounded-3xl p-16 text-white overflow-hidden shadow-2xl">
            {/* Background decorative elements */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-20 -translate-y-20"></div>
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/5 rounded-full translate-x-30 translate-y-30"></div>
            <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>

            <div className="relative z-10 text-gray-800">
              <div className="text-6xl mb-6">🎬</div>
              <h3 className="text-4xl font-bold mb-6 leading-tight">
                ¿Tienes un proyecto en mente?
              </h3>
              <p className="text-xl mb-10 opacity-95 max-w-2xl mx-auto leading-relaxed">
                Trabajemos juntos para dar vida a tu historia y crear algo extraordinario que conecte con tu audiencia
              </p>
              <button
                onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}
                className="group bg-white text-primary-600 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gray-50 transform hover:scale-105 hover:-translate-y-1 transition-all duration-300 shadow-xl hover:shadow-2xl relative overflow-hidden"
              >
                <span className="relative z-10">Iniciar Proyecto</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-50 to-secondary-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Portfolio
