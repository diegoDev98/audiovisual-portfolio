import { useState } from 'react'
import SocialIcon from './SocialIcon'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: '',
    message: ''
  })
  const [isFormValid, setIsFormValid] = useState(false)
  const [showSubmissionOptions, setShowSubmissionOptions] = useState(false)
  const [submissionMethod, setSubmissionMethod] = useState('')

  // WhatsApp phone number - UPDATE THIS WITH JULI'S ACTUAL WHATSAPP NUMBER
  // Format: Country code + area code + number (no spaces, no + sign)
  // Example for Argentina: '5491123456789' (54 = Argentina, 911 = Buenos Aires area code)
  const whatsappNumber = '5491123456789' // ⚠️ REPLACE WITH JULI'S ACTUAL WHATSAPP NUMBER

  const handleChange = (e) => {
    const newFormData = {
      ...formData,
      [e.target.name]: e.target.value
    }
    setFormData(newFormData)

    // Check if form is valid
    const isValid = newFormData.name.trim() !== '' &&
                   newFormData.email.trim() !== '' &&
                   newFormData.project !== '' &&
                   newFormData.message.trim() !== ''
    setIsFormValid(isValid)

    // Reset submission options if user starts editing again
    if (showSubmissionOptions) {
      setShowSubmissionOptions(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isFormValid) {
      setShowSubmissionOptions(true)
    }
  }

  const formatWhatsAppMessage = () => {
    const projectTypes = {
      'guion': 'Guión Original',
      'cortometraje': 'Cortometraje',
      'marketing': 'Marketing Digital',
      'serie': 'Serie Web',
      'otro': 'Otro'
    }

    const message = `¡Hola Juli! 👋

Me pongo en contacto contigo desde tu portfolio web.

📋 *INFORMACIÓN DE CONTACTO:*
• Nombre: ${formData.name}
• Email: ${formData.email}
• Tipo de proyecto: ${projectTypes[formData.project] || formData.project}

💬 *MENSAJE:*
${formData.message}

¡Espero que podamos trabajar juntos! 🎬✨`

    return encodeURIComponent(message)
  }

  const handleWhatsAppSubmit = () => {
    const message = formatWhatsAppMessage()
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`
    window.open(whatsappUrl, '_blank')
    setSubmissionMethod('whatsapp')

    // Reset form after a delay to show success message
    setTimeout(() => {
      resetForm()
    }, 3000)
  }

  const handleEmailSubmit = () => {
    const projectTypes = {
      'guion': 'Guión Original',
      'cortometraje': 'Cortometraje',
      'marketing': 'Marketing Digital',
      'serie': 'Serie Web',
      'otro': 'Otro'
    }

    const subject = `Consulta de proyecto: ${projectTypes[formData.project] || formData.project} - ${formData.name}`
    const body = `Hola Juli,

Me pongo en contacto contigo desde tu portfolio web.

INFORMACIÓN DE CONTACTO:
• Nombre: ${formData.name}
• Email: ${formData.email}
• Tipo de proyecto: ${projectTypes[formData.project] || formData.project}

MENSAJE:
${formData.message}

¡Espero que podamos trabajar juntos!

Saludos,
${formData.name}`

    const mailtoUrl = `mailto:juliwefer.audiovisual@email.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailtoUrl
    setSubmissionMethod('email')

    // Reset form after a delay to show success message
    setTimeout(() => {
      resetForm()
    }, 3000)
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      project: '',
      message: ''
    })
    setIsFormValid(false)
    setShowSubmissionOptions(false)
    setSubmissionMethod('')
  }

  return (
    <section style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fef7ff 0%, #fff7ed 50%, #dcfce7 100%)',
      display: 'flex',
      alignItems: 'center'
    }} className="px-4 py-12 sm:px-6 md:px-8 lg:py-20">
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%'
      }}>
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 relative z-10">
              <span className="gradient-text">Trabajemos Juntos</span>
            </h2>
            {/* Decorative background text */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <span className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-gray-300">CONTACTO</span>
            </div>
          </div>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-6 md:mb-8 px-4">
            ¿Tienes una historia que contar? Me encantaría escucharla y ayudarte a darle vida.
            Contactemos para crear algo extraordinario que conecte con tu audiencia.
          </p>
          <div className="flex items-center justify-center space-x-2 sm:space-x-4">
            <div className="w-8 sm:w-12 md:w-16 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"></div>
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full animate-pulse"></div>
            <div className="w-8 sm:w-12 md:w-16 h-1 bg-gradient-to-r from-secondary-500 to-accent-500 rounded-full"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-start">
          {/* Contact info */}
          <div className="space-y-6 md:space-y-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-10 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-500">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8 text-center">Información de Contacto</h3>

              <div className="space-y-4 md:space-y-6 lg:space-y-8">
                <div className="group flex items-center space-x-3 sm:space-x-4 md:space-x-6 p-3 md:p-4 rounded-xl md:rounded-2xl hover:bg-gradient-to-r hover:from-primary-50 hover:to-secondary-50 transition-all duration-300">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl md:rounded-2xl flex items-center justify-center text-white text-lg sm:text-xl md:text-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    📧
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-gray-800 text-sm sm:text-base md:text-lg">Email</div>
                    <div className="text-gray-600 text-xs sm:text-sm md:text-base break-all">juliwefer.audiovisual@email.com</div>
                  </div>
                </div>

                <div className="group flex items-center space-x-3 sm:space-x-4 md:space-x-6 p-3 md:p-4 rounded-xl md:rounded-2xl hover:bg-gradient-to-r hover:from-secondary-50 hover:to-accent-50 transition-all duration-300">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-r from-secondary-500 to-accent-500 rounded-xl md:rounded-2xl flex items-center justify-center text-white text-lg sm:text-xl md:text-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    📱
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-gray-800 text-sm sm:text-base md:text-lg">Teléfono</div>
                    <div className="text-gray-600 text-xs sm:text-sm md:text-base">+54 XXX XXX XXX</div>
                  </div>
                </div>

                <div className="group flex items-center space-x-3 sm:space-x-4 md:space-x-6 p-3 md:p-4 rounded-xl md:rounded-2xl hover:bg-gradient-to-r hover:from-accent-50 hover:to-creative-50 transition-all duration-300">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-r from-accent-500 to-creative-500 rounded-xl md:rounded-2xl flex items-center justify-center text-white text-lg sm:text-xl md:text-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    📍
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-gray-800 text-sm sm:text-base md:text-lg">Ubicación</div>
                    <div className="text-gray-600 text-xs sm:text-sm md:text-base">Buenos Aires, Argentina</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-10 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-500">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8 text-center">Servicios</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <div className="group text-center p-4 md:p-6 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl md:rounded-2xl hover:from-primary-100 hover:to-primary-200 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                  <div className="text-2xl sm:text-3xl md:text-4xl mb-2 md:mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">✍️</div>
                  <div className="font-bold text-primary-700 text-sm sm:text-base md:text-lg">Guiones</div>
                </div>
                <div className="group text-center p-4 md:p-6 bg-gradient-to-br from-secondary-50 to-secondary-100 rounded-xl md:rounded-2xl hover:from-secondary-100 hover:to-secondary-200 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                  <div className="text-2xl sm:text-3xl md:text-4xl mb-2 md:mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">🎬</div>
                  <div className="font-bold text-secondary-700 text-sm sm:text-base md:text-lg">Cortometrajes</div>
                </div>
                <div className="group text-center p-4 md:p-6 bg-gradient-to-br from-accent-50 to-accent-100 rounded-xl md:rounded-2xl hover:from-accent-100 hover:to-accent-200 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                  <div className="text-2xl sm:text-3xl md:text-4xl mb-2 md:mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">📱</div>
                  <div className="font-bold text-accent-700 text-sm sm:text-base md:text-lg">Marketing</div>
                </div>
                <div className="group text-center p-4 md:p-6 bg-gradient-to-br from-creative-50 to-creative-100 rounded-xl md:rounded-2xl hover:from-creative-100 hover:to-creative-200 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                  <div className="text-2xl sm:text-3xl md:text-4xl mb-2 md:mb-4 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">🎭</div>
                  <div className="font-bold text-creative-700 text-sm sm:text-base md:text-lg">Narrativa</div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Contact form */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-10 shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-500">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-6 md:mb-8 text-center">Envíame un Mensaje</h3>

            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6 lg:space-y-8">
              <div className="group">
                <label htmlFor="name" className="block text-sm sm:text-base font-bold text-gray-700 mb-2 md:mb-3 group-focus-within:text-primary-600 transition-colors duration-300">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 md:px-6 md:py-4 border-2 border-gray-200 rounded-xl md:rounded-2xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-gray-300 text-sm md:text-base"
                  placeholder="Tu nombre completo"
                  required
                />
              </div>

              <div className="group">
                <label htmlFor="email" className="block text-sm sm:text-base font-bold text-gray-700 mb-2 md:mb-3 group-focus-within:text-primary-600 transition-colors duration-300">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 md:px-6 md:py-4 border-2 border-gray-200 rounded-xl md:rounded-2xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-gray-300 text-sm md:text-base"
                  placeholder="tu@email.com"
                  required
                />
              </div>

              <div className="group">
                <label htmlFor="project" className="block text-sm sm:text-base font-bold text-gray-700 mb-2 md:mb-3 group-focus-within:text-primary-600 transition-colors duration-300">
                  Tipo de Proyecto
                </label>
                <select
                  id="project"
                  name="project"
                  value={formData.project}
                  onChange={handleChange}
                  className="w-full px-4 py-3 md:px-6 md:py-4 border-2 border-gray-200 rounded-xl md:rounded-2xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-300 bg-gray-50/50 hover:bg-white hover:border-gray-300 text-sm md:text-base"
                  required
                >
                  <option value="">Selecciona un tipo</option>
                  <option value="guion">Guión Original</option>
                  <option value="cortometraje">Cortometraje</option>
                  <option value="marketing">Marketing Digital</option>
                  <option value="serie">Serie Web</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              <div className="group">
                <label htmlFor="message" className="block text-sm sm:text-base font-bold text-gray-700 mb-2 md:mb-3 group-focus-within:text-primary-600 transition-colors duration-300">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 md:px-6 md:py-4 border-2 border-gray-200 rounded-xl md:rounded-2xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-300 resize-none bg-gray-50/50 hover:bg-white hover:border-gray-300 text-sm md:text-base md:rows-6"
                  placeholder="Cuéntame sobre tu proyecto, tus ideas y cómo puedo ayudarte..."
                  required
                ></textarea>
              </div>

              {submissionMethod ? (
                <div className="text-center py-8 md:py-12">
                  <div className="mb-6">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl md:text-3xl">
                        {submissionMethod === 'whatsapp' ? '📱' : '📧'}
                      </span>
                    </div>
                    <h4 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
                      ¡Mensaje enviado!
                    </h4>
                    <p className="text-sm md:text-base text-gray-600">
                      {submissionMethod === 'whatsapp'
                        ? 'Se abrió WhatsApp con tu mensaje. Juli te responderá pronto.'
                        : 'Se abrió tu cliente de email. Juli te responderá pronto.'}
                    </p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                    <div className="bg-green-500 h-2 rounded-full animate-pulse" style={{ width: '100%' }}></div>
                  </div>
                  <p className="text-xs md:text-sm text-gray-500">
                    El formulario se reiniciará automáticamente...
                  </p>
                </div>
              ) : !showSubmissionOptions ? (
                <button
                  type="submit"
                  disabled={!isFormValid}
                  className={`w-full text-base md:text-lg py-4 md:py-5 font-bold transform transition-all duration-300 relative overflow-hidden group rounded-xl md:rounded-2xl ${
                    isFormValid
                      ? 'btn-primary hover:scale-102 hover:shadow-2xl cursor-pointer'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  <span className="relative z-10">
                    {isFormValid ? 'Continuar 📩' : 'Completa todos los campos'}
                  </span>
                  {isFormValid && (
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-secondary-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  )}
                </button>
              ) : (
                <div className="space-y-4 md:space-y-6">
                  <div className="text-center mb-6">
                    <h4 className="text-lg md:text-xl font-bold text-gray-800 mb-2">¿Cómo prefieres enviar tu mensaje?</h4>
                    <p className="text-sm md:text-base text-gray-600">Elige tu método de contacto preferido</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={handleWhatsAppSubmit}
                      className="group bg-green-500 hover:bg-green-600 text-white py-4 md:py-5 px-6 rounded-xl md:rounded-2xl font-bold text-base md:text-lg transform hover:scale-105 hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center justify-center space-x-2">
                        <span>📱</span>
                        <span>WhatsApp</span>
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>

                    <button
                      type="button"
                      onClick={handleEmailSubmit}
                      className="group bg-blue-500 hover:bg-blue-600 text-white py-4 md:py-5 px-6 rounded-xl md:rounded-2xl font-bold text-base md:text-lg transform hover:scale-105 hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center justify-center space-x-2">
                        <span>📧</span>
                        <span>Email</span>
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 md:py-4 px-6 rounded-xl md:rounded-2xl font-medium text-sm md:text-base transform hover:scale-102 transition-all duration-300"
                  >
                    ← Volver a editar mensaje
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Enhanced Footer */}
        <div className="text-center mt-12 md:mt-16 lg:mt-20 pt-8 md:pt-12">
          {/* Decorative divider */}
          <div className="flex items-center justify-center mb-8 md:mb-12">
            <div className="w-16 sm:w-24 md:w-32 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
            <div className="mx-4 md:mx-6 w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"></div>
            <div className="w-16 sm:w-24 md:w-32 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center space-x-4 sm:space-x-6 md:space-x-8 mb-6 md:mb-10">
            <SocialIcon
              platform="linkedin"
              href="https://www.linkedin.com/in/julieta-solange-fernandez-8303b4143/"
              className="hover:shadow-blue-500/25"
            />
            <SocialIcon
              platform="instagram"
              href="https://instagram.com/jufernandez_ok"
              className="hover:shadow-pink-500/25"
            />

          </div>

          {/* Copyright */}
          <div className="bg-gradient-to-r from-gray-50 to-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100">
            <p className="text-gray-600 text-base sm:text-lg font-medium mb-1 md:mb-2">
              © 2025 Juli - Técnica en Producción Audiovisual
            </p>
            <p className="text-gray-500 text-xs sm:text-sm">
              Todos los derechos reservados. Creando historias que conectan.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
