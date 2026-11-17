import { useState } from "react";
import "./style.scss";

export default function Carousel({ pictures, title }) {
  const [index, setIndex] = useState(0);
  const total = pictures.length;

  const goPrev = () => setIndex((i) => (i - 1 + total) % total);
  const goNext = () => setIndex((i) => (i + 1) % total);

  return (
    <section className="carousel" aria-roledescription="carrousel" aria-label={`Photos de ${title}`}>
      <img
        className="carousel__image"
        src={pictures[index]}
        alt={`${title} : photo ${index + 1} sur ${total}`}
      />

      {total > 1 && (
        <>
          <button
            type="button"
            className="carousel__arrow carousel__arrow--prev"
            onClick={goPrev}
            aria-label="Photo précédente"
          >
            <svg viewBox="0 0 48 80" aria-hidden="true">
              <polyline points="40,8 8,40 40,72" />
            </svg>
          </button>
          <button
            type="button"
            className="carousel__arrow carousel__arrow--next"
            onClick={goNext}
            aria-label="Photo suivante"
          >
            <svg viewBox="0 0 48 80" aria-hidden="true">
              <polyline points="8,8 40,40 8,72" />
            </svg>
          </button>
          <p className="carousel__count" aria-live="polite">
            {index + 1}/{total}
          </p>
        </>
      )}
    </section>
  );
}
