"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Icon } from "./Icon";
import type { Ornament } from "@/data/types";

const normalize = (value: string) =>
  value.toLowerCase().replace(/ё/g, "е").replace(/\s+/g, " ").trim();

export function OrnamentGallery({ items }: { items: Ornament[] }) {
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const searchId = useId();
  const captionId = useId();

  const normalized = normalize(query);
  const filtered = useMemo(
    () =>
      normalized
        ? items.filter((item) => normalize(item.search).includes(normalized))
        : items,
    [items, normalized],
  );

  const activeIndex = activeId
    ? filtered.findIndex((item) => item.id === activeId)
    : -1;
  const current = activeIndex >= 0 ? filtered[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialogOpen && !dialog.open) {
      document.body.style.overflow = "hidden";
      dialog.showModal();
    }
    if (!dialogOpen && dialog.open) {
      dialog.close();
    }
  }, [dialogOpen]);

  useEffect(
    () => () => {
      document.body.style.overflow = "";
    },
    [],
  );

  const close = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setDialogOpen(false);
    setActiveId(null);
    document.body.style.overflow = "";
  };

  const open = (id: string) => {
    setActiveId(id);
    setDialogOpen(true);
  };

  const showPrevious = () => {
    if (activeIndex < 0) return;
    const next = (activeIndex - 1 + filtered.length) % filtered.length;
    setActiveId(filtered[next].id);
  };

  const showNext = () => {
    if (activeIndex < 0) return;
    const next = (activeIndex + 1) % filtered.length;
    setActiveId(filtered[next].id);
  };

  const onDialogClose = () => {
    setDialogOpen(false);
    setActiveId(null);
    document.body.style.overflow = "";
  };

  return (
    <>
      <div className="ornament-toolbar">
        <div className="ornament-search">
          <label htmlFor={searchId} className="sr-only">
            Поиск по названию или артикулу орнамента
          </label>
          <span className="ornament-search__icon" aria-hidden="true">
            <Icon name="search" size={19} />
          </span>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Название или артикул"
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              className="ornament-search__clear"
              onClick={() => setQuery("")}
              aria-label="Очистить поиск"
            >
              <Icon name="close" size={16} />
            </button>
          )}
        </div>
        <p className="ornament-toolbar__count" aria-live="polite">
          {normalized
            ? `Найдено ${filtered.length} из ${items.length}`
            : `В каталоге ${items.length} орнаментов`}
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="ornament-grid">
          {filtered.map((item) => (
            <button
              type="button"
              className="ornament-card"
              key={item.id}
              onClick={() => open(item.id)}
              aria-label={`Открыть орнамент «${item.name}», артикул ${item.article}`}
            >
              <span className="ornament-card__media">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="ornament-card__image"
                />
              </span>
              <span className="ornament-card__meta">
                <span className="ornament-card__article">
                  Артикул {item.article}
                </span>
                <strong>{item.name}</strong>
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="ornament-empty">
          <p>Ничего не нашлось. Попробуйте другое название или артикул.</p>
          <button
            type="button"
            className="btn btn--outline btn--small"
            onClick={() => setQuery("")}
          >
            Показать все орнаменты
          </button>
        </div>
      )}

      <dialog
        ref={dialogRef}
        className="image-modal image-modal--ornament"
        aria-label="Просмотр орнамента"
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
        {current && activeIndex >= 0 && (
          <div className="image-modal__panel">
            <div className="image-modal__top">
              <span className="image-modal__counter">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(filtered.length).padStart(2, "0")}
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

            <div className="image-modal__stage image-modal__stage--ornament">
              <button
                type="button"
                className="image-modal__nav image-modal__nav--prev"
                aria-label="Предыдущий орнамент"
                onClick={showPrevious}
              >
                <Icon name="chevronLeft" size={26} />
              </button>
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="80vw"
                className="image-modal__image"
              />
              <button
                type="button"
                className="image-modal__nav image-modal__nav--next"
                aria-label="Следующий орнамент"
                onClick={showNext}
              >
                <Icon name="chevronRight" size={26} />
              </button>
            </div>

            <div className="image-modal__footer" id={captionId}>
              <p className="image-modal__ornament-title">
                <span>Артикул {current.article}</span>
                {current.name}
              </p>
              <p className="image-modal__ornament-note">
                Изготовим решётку с этим орнаментом по вашим размерам. Формат,
                материал и тип обработки согласуем с вами.
              </p>
              <Link
                href="/dekorativnye_reshyotki#lead"
                className="btn btn--brass btn--small"
                onClick={close}
              >
                Заказать с этим орнаментом
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
