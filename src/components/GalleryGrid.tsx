"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "./Icon";
import type { GalleryImage } from "@/data/types";

export function GalleryGrid({
  items,
  columns = 3,
  showCaptions = true,
}: {
  items: GalleryImage[];
  columns?: 3 | 4;
  showCaptions?: boolean;
}) {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const captionId = useId();
  const current = active === null ? null : items[active];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active !== null && !dialog.open) {
      document.body.style.overflow = "hidden";
      dialog.showModal();
    }
    if (active === null && dialog.open) {
      dialog.close();
    }
  }, [active]);

  useEffect(
    () => () => {
      document.body.style.overflow = "";
    },
    [],
  );

  const close = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setActive(null);
    document.body.style.overflow = "";
  };

  const showPrevious = () =>
    setActive((index) =>
      index === null ? index : (index - 1 + items.length) % items.length,
    );
  const showNext = () =>
    setActive((index) => (index === null ? index : (index + 1) % items.length));

  const onDialogClose = () => {
    setActive(null);
    document.body.style.overflow = "";
  };

  const sizes =
    columns === 4
      ? "(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
      : "(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw";

  return (
    <>
      <div
        className={`gallery gallery--${columns}`}
        aria-label="Галерея работ"
      >
        {items.map((item, index) => (
          <figure className="gallery__item" key={item.id}>
            <button
              type="button"
              className="gallery__card"
              onClick={() => setActive(index)}
              aria-label={`Открыть изображение: ${item.alt}`}
            >
              <span className="gallery__media">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={sizes}
                  className="gallery__image"
                />
                <span className="gallery__zoom" aria-hidden="true">
                  <Icon name="zoom" size={22} />
                </span>
              </span>
            </button>
            {showCaptions && (
              <figcaption>
                <span className="gallery__caption">{item.caption}</span>
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="image-modal"
        aria-label="Просмотр изображения"
        onClose={onDialogClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            showPrevious();
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            showNext();
          }
        }}
      >
        {current && active !== null && (
          <div className="image-modal__panel">
            <div className="image-modal__top">
              <span className="image-modal__counter">
                {String(active + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                className="icon-button image-modal__close"
                aria-label="Закрыть просмотр"
                onClick={close}
              >
                <Icon name="close" size={24} />
              </button>
            </div>

            <div className="image-modal__stage">
              <button
                type="button"
                className="image-modal__nav image-modal__nav--prev"
                aria-label="Предыдущее изображение"
                onClick={showPrevious}
              >
                <Icon name="chevronLeft" size={26} />
              </button>
              <Image
                key={current.id}
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="90vw"
                className="image-modal__image"
              />
              <button
                type="button"
                className="image-modal__nav image-modal__nav--next"
                aria-label="Следующее изображение"
                onClick={showNext}
              >
                <Icon name="chevronRight" size={26} />
              </button>
            </div>

            <div className="image-modal__footer">
              <p id={captionId}>{current.caption}</p>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
