const ProjectCard = ({ project }) => {
  return (
    <div className="group relative">
      {/* Main card container with glassmorphism effect */}
      <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-white/20">

        {/* Header section with improved gradient */}
        <div className={`${project.bgColor} p-8 relative overflow-hidden`}>
          {/* Floating emoji with animation */}
          <div className="flex items-center justify-between mb-6">
            <div className="text-5xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 filter drop-shadow-lg">
              {project.image}
            </div>
            <span className={`px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r ${project.color} text-white shadow-lg transform group-hover:scale-105 transition-all duration-300`}>
              {project.category}
            </span>
          </div>

          {/* Title with better typography */}
          <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-primary-600 transition-colors duration-300 leading-tight">
            {project.title}
          </h3>

          {/* Description with improved spacing */}
          <p className="text-gray-600 mb-6 leading-relaxed text-base">
            {project.description}
          </p>

          {/* Tags with better styling */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1.5 bg-white/70 backdrop-blur-sm text-gray-700 text-sm rounded-full font-medium border border-white/30 hover:bg-white/90 transition-all duration-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Metrics with enhanced design */}
          <div className="space-y-3">
            {project.metrics.map((metric, index) => (
              <div key={index} className="flex items-center text-sm text-gray-700 font-medium">
                <div className={`w-3 h-3 bg-gradient-to-r ${project.color} rounded-full mr-3 shadow-sm`}></div>
                {metric}
              </div>
            ))}
          </div>

          {/* Enhanced decorative elements */}
          <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.color} opacity-10 rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:scale-125 group-hover:rotate-12 transition-all duration-700`}></div>
          <div className={`absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr ${project.color} opacity-5 rounded-tr-full transform -translate-x-4 translate-y-4 group-hover:scale-110 transition-all duration-500`}></div>
        </div>

        {/* Action section with improved button */}
        <div className="p-6 bg-gradient-to-r from-white to-gray-50">
          <button className="w-full btn-primary group-hover:shadow-xl transform group-hover:scale-102 transition-all duration-300 relative overflow-hidden">
            <span className="relative z-10">Ver Detalles</span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-secondary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>

        {/* Subtle border glow effect */}
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none`}></div>
      </div>
    </div>
  )
}

export default ProjectCard
