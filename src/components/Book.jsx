import { forwardRef, useState, useEffect } from "react";
import HTMLFlipBook from "react-pageflip";
import { WRITINGS } from "../writings";
import "./Book.css";

const BookPage = forwardRef(function BookPage(
  { children, className = "" },
  ref
) {
  return (
    <div className={`book-page ${className}`.trim()} ref={ref}>
      {children}
    </div>
  );
});

function useBookDimensions() {
  const [dims, setDims] = useState({ width: 340, height: 480 });

  useEffect(() => {
    const update = () => {
      const maxW = Math.min(400, Math.max(260, window.innerWidth - 48));
      const h = Math.round(maxW * 1.36);
      setDims({ width: maxW, height: h });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return dims;
}

export default function Book() {
  const { width, height } = useBookDimensions();

  return (
    <div className="book-root">
      <HTMLFlipBook
        width={width}
        height={height}
        size="fixed"
        maxShadowOpacity={0}
        drawShadow={false}
        showCover
        flippingTime={900}
        usePortrait
      >
        {/* Tapas duras: primera y última página (showCover) */}
        <BookPage>
          <div className="book-cover">
            <div className="book-cover__border">
              <p className="book-cover__subtitle">Cuaderno de</p>
              <h2 className="book-cover__title">Mis Escrituras</h2>
              <div className="book-cover__ornament" aria-hidden />
            </div>
          </div>
        </BookPage>

        {WRITINGS.map((w) => (
          <BookPage key={w.id}>
            <div className="book-sheet">
              <h3 className="book-sheet__title">{w.title}</h3>
              <div className="book-sheet__body">{w.body}</div>
              {w.link && (
                <div className="book-sheet__link">
                  <a
                    href={w.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ fontSize: "0.8rem", padding: "0.45rem 1.1rem" }}
                  >
                    {w.link.label}
                  </a>
                </div>
              )}
            </div>
          </BookPage>
        ))}

        <BookPage>
          <div className="book-back">
            <span className="book-back__text">Fin</span>
          </div>
        </BookPage>
      </HTMLFlipBook>
    </div>
  );
}
