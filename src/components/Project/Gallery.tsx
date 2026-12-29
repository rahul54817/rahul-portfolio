import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { GalleryContainer, LightboxContainer } from "./styles";

interface GalleryProps {
  title: string;
  images: string[];
}

export function Gallery({ title, images }: GalleryProps) {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const many = images.length > 1;

  const go = (step: number) =>
    setCurrent((prev) => (prev + step + images.length) % images.length);

  return (
    <GalleryContainer>
      <button
        type="button"
        className="screenshot"
        aria-label={`Open ${title} screenshots full screen`}
        onClick={() => setOpen(true)}
      >
        <img
          src={images[current]}
          alt={`${title}, screenshot ${current + 1} of ${images.length}`}
          loading="lazy"
        />
      </button>

      {many && (
        <>
          <button type="button" className="arrow prev" aria-label="Previous screenshot" onClick={() => go(-1)}>
            ‹
          </button>
          <button type="button" className="arrow next" aria-label="Next screenshot" onClick={() => go(1)}>
            ›
          </button>
          <div className="dots">
            {images.map((image, index) => (
              <button
                type="button"
                key={image}
                className={index === current ? "dot active" : "dot"}
                aria-label={`Show screenshot ${index + 1}`}
                aria-current={index === current}
                onClick={() => setCurrent(index)}
              />
            ))}
          </div>
        </>
      )}

      {open && (
        <Lightbox
          title={title}
          image={images[current]}
          position={`${current + 1} / ${images.length}`}
          many={many}
          onStep={go}
          onClose={() => setOpen(false)}
        />
      )}
    </GalleryContainer>
  );
}

interface LightboxProps {
  title: string;
  image: string;
  position: string;
  many: boolean;
  onStep: (step: number) => void;
  onClose: () => void;
}

function Lightbox({ title, image, position, many, onStep, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock page scroll while open, and give focus back to the page afterwards.
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") onClose();
    if (many && event.key === "ArrowLeft") onStep(-1);
    if (many && event.key === "ArrowRight") onStep(1);

    if (event.key === "Tab") {
      const buttons = dialogRef.current!.querySelectorAll("button");
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  // Rendered in <body> so animated or clipped parents can't trap the overlay.
  return createPortal(
    <LightboxContainer
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screenshots`}
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button type="button" className="close" ref={closeRef} aria-label="Close" onClick={onClose}>
        ×
      </button>
      <img src={image} alt={`${title}, screenshot ${position}`} />
      {many && (
        <div className="controls">
          <button type="button" aria-label="Previous screenshot" onClick={() => onStep(-1)}>
            ‹
          </button>
          <span aria-live="polite">{position}</span>
          <button type="button" aria-label="Next screenshot" onClick={() => onStep(1)}>
            ›
          </button>
        </div>
      )}
    </LightboxContainer>,
    document.body
  );
}
