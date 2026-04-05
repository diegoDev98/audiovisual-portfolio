import { useState, useEffect } from "react";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { id: "inicio", label: "Inicio" },
    { id: "sobre-mi", label: "Sobre Mí" },
    { id: "guiones", label: "Guiones" },
    { id: "portfolio", label: "Portfolio" },
    { id: "reconocimientos", label: "Reconocimientos" },
    { id: "contacto", label: "Contacto" },
  ];

  return (
    <nav
      role="navigation"
      aria-label="Navegación principal"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100000,
        transition: "all 0.3s ease",
        background: isScrolled ? "rgba(255, 255, 255, 0.95)" : "transparent",
        backdropFilter: isScrolled ? "blur(10px)" : "none",
        boxShadow: isScrolled ? "0 10px 15px -3px rgba(0, 0, 0, 0.1)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "4rem",
          }}
        >
          {/* Logo */}
          <button
            onClick={() => scrollToSection("inicio")}
            aria-label="Ir al inicio - Juli Portfolio"
            style={{
              border: "none",
              cursor: "pointer",
              fontSize: "1.5rem",
              fontWeight: "bold",
              transition: "all 0.3s ease",
              textShadow: isScrolled
                ? "none"
                : "2px 2px 4px rgba(0, 0, 0, 0.5)",
              filter: isScrolled
                ? "none"
                : "drop-shadow(1px 1px 2px rgba(0, 0, 0, 0.8))",
            }}
            className={isScrolled ? "gradient-text" : ""}
          >
            <span
              style={{
                color: isScrolled ? "transparent" : "white",
                textShadow: isScrolled
                  ? "none"
                  : "2px 2px 4px rgba(0, 0, 0, 0.7)",
              }}
            >
              Juli
            </span>
          </button>

          {/* Desktop Navigation */}
          <div
            style={{
              display: window.innerWidth >= 768 ? "flex" : "none",
              alignItems: "center",
              gap: "2rem",
            }}
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "500",
                  transition: "all 0.3s ease",
                  color: isScrolled ? "#374151" : "white",
                  padding: "0.5rem 1rem",
                  borderRadius: "0.5rem",
                  textShadow: isScrolled
                    ? "none"
                    : "1px 1px 2px rgba(0, 0, 0, 0.8)",
                  filter: isScrolled
                    ? "none"
                    : "drop-shadow(1px 1px 1px rgba(0, 0, 0, 0.5))",
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = "#ed5fff";
                  e.target.style.background = isScrolled
                    ? "#fef7ff"
                    : "rgba(255, 255, 255, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = isScrolled ? "#374151" : "white";
                  e.target.style.background = "transparent";
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={
              isMobileMenuOpen
                ? "Cerrar menú de navegación"
                : "Abrir menú de navegación"
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            style={{
              display: window.innerWidth < 768 ? "block" : "none",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "0.5rem",
              color: isScrolled ? "#374151" : "white",
              textShadow: isScrolled
                ? "none"
                : "1px 1px 2px rgba(0, 0, 0, 0.8)",
              filter: isScrolled
                ? "none"
                : "drop-shadow(1px 1px 1px rgba(0, 0, 0, 0.5))",
            }}
          >
            <svg
              style={{ width: "1.5rem", height: "1.5rem" }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            role="menu"
            aria-label="Menú de navegación móvil"
            style={{
              display: window.innerWidth < 768 ? "block" : "none",
              background: "rgba(255, 255, 255, 0.95)",
              backdropFilter: "blur(10px)",
              borderRadius: "1rem",
              marginTop: "0.5rem",
              padding: "1rem",
              boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
            }}
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                role="menuitem"
                aria-label={`Ir a la sección ${item.label}`}
                style={{
                  display: "block",
                  width: "100%",
                  textAlign: "left",
                  padding: "0.75rem 1rem",
                  color: "#374151",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  borderRadius: "0.75rem",
                  transition: "all 0.3s ease",
                  marginBottom: "0.25rem",
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = "#ed5fff";
                  e.target.style.background = "#fef7ff";
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = "#374151";
                  e.target.style.background = "transparent";
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
