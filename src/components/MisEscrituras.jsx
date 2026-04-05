import Book from "./Book";

export default function MisEscrituras() {
  return (
    <section
      className="mis-escrituras-section"
      id="mis-escrituras"
      aria-label="Mis Escrituras - Libro interactivo"
      style={{
        padding: "clamp(3rem, 8vw, 5rem) 1.5rem",
        background:
          "linear-gradient(165deg, #fff7ed 0%, #fdf2f8 45%, #ede9fe 100%)",
      }}
    >
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>
        <header
          style={{
            textAlign: "center",
            marginBottom: "clamp(2rem, 5vw, 2.5rem)",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
              fontWeight: "bold",
              marginBottom: "1rem",
            }}
          >
            <span className="gradient-text">Mis Escrituras</span>
          </h2>
          <p
            style={{
              color: "#6b7280",
              fontSize: "1rem",
              maxWidth: "36rem",
              margin: "0 auto",
            }}
          >
            Pasá las páginas para leer fragmentos y abrir enlaces a textos
            completos.
          </p>
          <div
            style={{
              width: "6rem",
              height: "0.25rem",
              background: "linear-gradient(135deg, #ed5fff 0%, #f97316 100%)",
              margin: "1.25rem auto 0",
              borderRadius: "9999px",
            }}
          />
        </header>

        <Book />
      </div>
    </section>
  );
}
