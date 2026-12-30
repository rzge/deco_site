"use client";

import { useState } from "react";
import { Icon } from "./Icon";
import { siteConfig } from "@/lib/site";

export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="map-card">
      {!loaded ? (
        <div className="map-card__placeholder">
          <div className="map-card__grid" aria-hidden="true" />
          <div className="map-card__pin" aria-hidden="true">
            <Icon name="mapPin" size={32} />
          </div>
          <div className="map-card__content">
            <p className="eyebrow">Как нас найти</p>
            <p className="map-card__title">Схема проезда</p>
            <p>{siteConfig.productionAddress}</p>
            <button
              type="button"
              className="btn btn--brass btn--small"
              onClick={() => setLoaded(true)}
            >
              Показать карту
            </button>
            <a
              href={siteConfig.yandexMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="map-card__link"
            >
              Открыть в Яндекс Картах
              <Icon name="arrowUpRight" size={16} />
            </a>
          </div>
        </div>
      ) : (
        <div className="map-card__frame">
          <iframe
            src={siteConfig.yandexMapEmbedUrl}
            title="Карта: офис и производство Decobrass, Москва, Черницынский проезд, 3с3"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}
    </div>
  );
}
