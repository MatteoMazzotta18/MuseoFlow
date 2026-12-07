import React, { useState } from 'react';
import { Images, Maximize2, X } from 'lucide-react';
import { MultimediaGalleryItem } from '../../types';

interface ImageComparisonGalleryProps {
  title: string;
  description: string;
  items: MultimediaGalleryItem[];
}

export const ImageComparisonGallery: React.FC<ImageComparisonGalleryProps> = ({
  title,
  description,
  items
}) => {
  const [expandedItem, setExpandedItem] = useState<MultimediaGalleryItem | null>(null);

  return (
    <div className="gallery-wrapper" data-name="Recurso multimedia · Cuadro de imágenes">
      <div className="gallery-header">
        <div className="gallery-title-stack">
          <span className="gallery-eyebrow">RECURSO MULTIMEDIA · CUADRO DE IMÁGENES</span>
          <h3 className="gallery-title font-serif">{title}</h3>
        </div>
        <Images size={20} color="#24231f" strokeWidth={1.8} />
      </div>

      <p className="gallery-description">{description}</p>

      <div className="gallery-grid">
        {items.map((item, idx) => (
          <div key={item.id} className="gallery-plate-card">
            <div className="plate-visual-box">
              {item.imageSrc ? (
                <img src={item.imageSrc} alt={item.title} className="plate-img" />
              ) : (
                <div className="plate-pending">
                  <span className="plate-index">LÁMINA 0{idx + 1}</span>
                  <span className="plate-pending-tag">Imagen pendiente de incorporación</span>
                </div>
              )}
              <button
                type="button"
                className="plate-zoom-btn"
                onClick={() => setExpandedItem(item)}
                aria-label={`Ampliar ${item.title}`}
                title="Ampliar lámina"
              >
                <Maximize2 size={14} color="#ffffff" />
                <span>Ampliar</span>
              </button>
            </div>

            <div className="plate-meta">
              <span className="plate-subtitle">{item.subtitle}</span>
              <h4 className="plate-title font-serif">{item.title}</h4>
              <p className="plate-caption">{item.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {expandedItem && (
        <div className="gallery-lightbox-backdrop" onClick={() => setExpandedItem(null)}>
          <div className="gallery-lightbox-card screen-fade-enter" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-top">
              <span className="lightbox-eyebrow">{expandedItem.subtitle}</span>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setExpandedItem(null)}
                aria-label="Cerrar vista ampliada"
              >
                <X size={18} color="#24231f" />
              </button>
            </div>

            <h4 className="lightbox-title font-serif">{expandedItem.title}</h4>

            <div className="lightbox-stage">
              {expandedItem.imageSrc ? (
                <img src={expandedItem.imageSrc} alt={expandedItem.title} className="lightbox-img" />
              ) : (
                <div className="lightbox-pending">
                  <span className="plate-pending-tag">Recurso gráfico original pendiente</span>
                  <p className="lightbox-pending-note">
                    Espacio reservado para la reproducción de alta resolución de «{expandedItem.title}».
                  </p>
                </div>
              )}
            </div>

            <p className="lightbox-caption">{expandedItem.caption}</p>

            <button
              type="button"
              className="lightbox-back-btn"
              onClick={() => setExpandedItem(null)}
            >
              Volver al recorrido
            </button>
          </div>
        </div>
      )}

      <style>{`
        .gallery-wrapper {
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 100%;
        }

        .gallery-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }

        .gallery-title-stack {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .gallery-eyebrow {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          color: var(--conflicto-accent);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .gallery-title {
          font-size: 22px;
          font-weight: 400;
          color: var(--text-primary);
          line-height: 1.2;
        }

        .gallery-description {
          font-family: var(--font-sans);
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          width: 100%;
        }

        @media (max-width: 360px) {
          .gallery-grid {
            grid-template-columns: 1fr;
          }
        }

        .gallery-plate-card {
          border: 1px solid var(--border-subtle);
          border-radius: var(--border-radius-sm);
          background-color: #ffffff;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .plate-visual-box {
          height: 126px;
          background-color: var(--bg-dark);
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 10px;
        }

        .plate-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .plate-pending {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 6px;
        }

        .plate-index {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          color: #d7d2c7;
          letter-spacing: 1px;
        }

        .plate-pending-tag {
          font-family: var(--font-sans);
          font-size: 9.5px;
          font-weight: 600;
          color: #fceaf2;
          background-color: rgba(178, 45, 110, 0.35);
          border: 1px solid rgba(178, 45, 110, 0.7);
          padding: 3px 8px;
          border-radius: 9999px;
          line-height: 1.25;
        }

        .plate-zoom-btn {
          position: absolute;
          bottom: 8px;
          right: 8px;
          background-color: rgba(36, 35, 31, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: 4px;
          padding: 4px 8px;
          display: flex;
          align-items: center;
          gap: 4px;
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 500;
          color: #ffffff;
        }

        .plate-zoom-btn:hover {
          background-color: var(--conflicto-accent);
          border-color: var(--conflicto-accent);
        }

        .plate-meta {
          padding: 10px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .plate-subtitle {
          font-family: var(--font-sans);
          font-size: 9.5px;
          font-weight: 600;
          color: var(--conflicto-accent);
          text-transform: uppercase;
          letter-spacing: 0.4px;
        }

        .plate-title {
          font-size: 15px;
          color: var(--text-primary);
          line-height: 1.2;
        }

        .plate-caption {
          font-family: var(--font-sans);
          font-size: 11px;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .gallery-lightbox-backdrop {
          position: fixed;
          inset: 0;
          background-color: rgba(36, 35, 31, 0.7);
          backdrop-filter: blur(3px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 110;
          padding: 20px;
        }

        .gallery-lightbox-card {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-light);
          border-radius: var(--border-radius-md);
          padding: 22px;
          width: 100%;
          max-width: 360px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.25);
        }

        .lightbox-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .lightbox-eyebrow {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          color: var(--conflicto-accent);
          text-transform: uppercase;
          letter-spacing: 0.8px;
        }

        .lightbox-close {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: rgba(36, 35, 31, 0.06);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .lightbox-title {
          font-size: 24px;
          font-weight: 400;
          color: var(--text-primary);
          line-height: 1.15;
        }

        .lightbox-stage {
          height: 200px;
          background-color: var(--bg-dark);
          border-radius: var(--border-radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 18px;
          overflow: hidden;
        }

        .lightbox-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .lightbox-pending {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 10px;
        }

        .lightbox-pending-note {
          font-family: var(--font-sans);
          font-size: 12px;
          color: #d7d2c7;
          line-height: 1.45;
        }

        .lightbox-caption {
          font-family: var(--font-sans);
          font-size: 13px;
          color: var(--text-primary);
          line-height: 1.5;
        }

        .lightbox-back-btn {
          height: 46px;
          background-color: var(--conflicto-accent);
          color: #ffffff;
          border-radius: var(--border-radius-sm);
          font-family: var(--font-sans);
          font-size: 14px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
        }
      `}</style>
    </div>
  );
};
