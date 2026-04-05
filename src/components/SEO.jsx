import { useEffect } from 'react'

/**
 * SEO Component for dynamic meta tag management
 * This component can be used to update meta tags dynamically for different sections
 */
const SEO = ({ 
  title, 
  description, 
  keywords, 
  image, 
  url, 
  type = 'website',
  structuredData 
}) => {
  useEffect(() => {
    // Update document title
    if (title) {
      document.title = title
    }

    // Update meta description
    if (description) {
      updateMetaTag('name', 'description', description)
      updateMetaTag('property', 'og:description', description)
      updateMetaTag('property', 'twitter:description', description)
    }

    // Update keywords
    if (keywords) {
      updateMetaTag('name', 'keywords', keywords)
    }

    // Update Open Graph image
    if (image) {
      updateMetaTag('property', 'og:image', image)
      updateMetaTag('property', 'twitter:image', image)
    }

    // Update canonical URL
    if (url) {
      updateMetaTag('property', 'og:url', url)
      updateMetaTag('property', 'twitter:url', url)
      updateCanonicalUrl(url)
    }

    // Update Open Graph type
    if (type) {
      updateMetaTag('property', 'og:type', type)
    }

    // Update structured data
    if (structuredData) {
      updateStructuredData(structuredData)
    }
  }, [title, description, keywords, image, url, type, structuredData])

  const updateMetaTag = (attribute, name, content) => {
    let element = document.querySelector(`meta[${attribute}="${name}"]`)
    if (element) {
      element.setAttribute('content', content)
    } else {
      element = document.createElement('meta')
      element.setAttribute(attribute, name)
      element.setAttribute('content', content)
      document.head.appendChild(element)
    }
  }

  const updateCanonicalUrl = (url) => {
    let canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      canonical.setAttribute('href', url)
    } else {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      canonical.setAttribute('href', url)
      document.head.appendChild(canonical)
    }
  }

  const updateStructuredData = (data) => {
    // Remove existing structured data
    const existingScript = document.querySelector('script[type="application/ld+json"]')
    if (existingScript) {
      existingScript.remove()
    }

    // Add new structured data
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(data)
    document.head.appendChild(script)
  }

  return null // This component doesn't render anything
}

// Predefined SEO configurations for different sections
export const seoConfigs = {
  home: {
    title: 'Juli - Guionista & Técnica en Producción Audiovisual | Creadora de Historias',
    description: 'Julieta Solange Fernandez - Técnica en Producción Audiovisual especializada en guiones creativos. Más de 50 guiones escritos, 25+ proyectos completados.',
    keywords: 'guionista, producción audiovisual, cortometrajes, marketing digital, narrativa, España, guiones creativos, Julieta Fernandez',
    url: 'https://portfolio-audiovisual.web.app/',
    image: 'https://portfolio-audiovisual.web.app/og-image.jpg'
  },
  about: {
    title: 'Sobre Mí - Juli | Técnica en Producción Audiovisual',
    description: 'Conoce más sobre Julieta Solange Fernandez, técnica en producción audiovisual especializada en guiones creativos y narrativa que conecta.',
    keywords: 'sobre juli, biografía, técnica audiovisual, guionista profesional, experiencia',
    url: 'https://portfolio-audiovisual.web.app/#sobre-mi'
  },
  scripts: {
    title: 'Guiones - Juli | Trabajos de Escritura y Narrativa',
    description: 'Explora los guiones creativos de Juli: cortometrajes, narrativas originales y proyectos audiovisuales que conectan con las audiencias.',
    keywords: 'guiones, cortometrajes, narrativa creativa, escritura audiovisual, storytelling',
    url: 'https://portfolio-audiovisual.web.app/#guiones'
  },
  portfolio: {
    title: 'Portfolio - Juli | Proyectos de Marketing Digital y Audiovisual',
    description: 'Descubre los proyectos de marketing digital, campañas audiovisuales y trabajos creativos de Juli en producción audiovisual.',
    keywords: 'portfolio, marketing digital, campañas audiovisuales, proyectos creativos',
    url: 'https://portfolio-audiovisual.web.app/#portfolio'
  },
  contact: {
    title: 'Contacto - Juli | Colaboremos en tu Próximo Proyecto',
    description: 'Ponte en contacto con Juli para colaborar en tu próximo proyecto audiovisual, guión o campaña de marketing digital.',
    keywords: 'contacto, colaboración, proyectos audiovisuales, contratar guionista',
    url: 'https://portfolio-audiovisual.web.app/#contacto'
  }
}

export default SEO
