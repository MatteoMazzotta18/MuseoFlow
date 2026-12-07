import React from 'react';
import { CheckCircle, ArrowRight, Compass, Lock } from 'lucide-react';
import { Header } from '../common/Header';
import { ProgressBar } from '../common/ProgressBar';
import { EditorialFooter } from '../common/EditorialFooter';
import { useMuseum } from '../../context/MuseumContext';
import { CONFLICTO_MILESTONES } from '../../data/museumData';
import { ARCHIVE_RECONSTRUCTED_CONTENT } from '../../data/conflictoStops';

export const ScreenArchiveReconstructed: React.FC = () => {
  const {
    completedStops,
    isArchiveUnlocked,
    goToScreen,
    exploreOtherRoute,
    navigateToStop
  } = useMuseum();

  return (
    <div
      className="screen-container screen-fade-enter"
      data-name="Pantalla Final · Archivo Reconstruido"
    >
      <Header showBack={true} showMap={true} />

      <main className="archive-content" data-name="Cierre del recorrido Conflicto">
        <ProgressBar
          routeName="CONFLICTO"
          currentStop={Math.min(completedStops.length, 10)}
          totalStops={10}
          isCompleted={isArchiveUnlocked}
          accentColor="#b22d6e"
        />

        {!isArchiveUnlocked ? (
          <section className="archive-locked-card" data-name="Archivo aún incompleto">
            <div className="locked-icon-circle">
              <Lock size={22} color="#b22d6e" />
            </div>
            <span className="status-pill pending">
              ESTADO DEL ARCHIVO: INCOMPLETO ({completedStops.length}/10)
            </span>
            <h1 className="archive-title font-serif">Archivo pendiente de reconstrucción</h1>
            <p className="archive-locked-desc">
              Debes completar las 10 paradas del recorrido «Conflicto» de forma secuencial para
              desbloquear el cierre del archivo.
            </p>
            <button
              type="button"
              className="primary-finish-btn"
              onClick={() => goToScreen('route-map')}
            >
              <span>Volver al mapa del recorrido</span>
              <ArrowRight size={20} color="#ffffff" />
            </button>
          </section>
        ) : (
          <>
            <section className="archive-hero" data-name="Estado y título final">
              <div className="status-badge-row">
                <CheckCircle size={16} color="#1f6f4a" strokeWidth={2.4} />
                <span className="status-pill">{ARCHIVE_RECONSTRUCTED_CONTENT.status}</span>
              </div>

              <h1 className="archive-title font-serif">{ARCHIVE_RECONSTRUCTED_CONTENT.title}</h1>
            </section>

            <section className="martina-message-card" data-name="Mensaje para Martina">
              <span className="message-eyebrow">EXPEDIENTE FINAL · PARA MARTINA</span>
              <p className="message-text font-serif">
                {ARCHIVE_RECONSTRUCTED_CONTENT.messageForMartina}
              </p>
            </section>

            <section className="connected-stops-section" data-name="Paradas conectadas">
              <div className="connected-header">
                <span className="connected-eyebrow">CONEXIONES RECUPERADAS</span>
                <span className="connected-count">10 / 10 paradas</span>
              </div>

              <div className="connected-list">
                {CONFLICTO_MILESTONES.map((stop) => (
                  <button
                    key={stop.index}
                    type="button"
                    className="connected-item"
                    onClick={() => navigateToStop(stop.index)}
                  >
                    <span className="connected-num">{stop.numberStr}</span>
                    <span className="connected-name">{stop.name}</span>
                    <CheckCircle size={15} color="#b22d6e" strokeWidth={2.4} />
                  </button>
                ))}
              </div>
            </section>

            <section className="final-actions" data-name="Acciones finales">
              <button
                type="button"
                className="primary-finish-btn"
                onClick={() => goToScreen('welcome')}
              >
                <span>{ARCHIVE_RECONSTRUCTED_CONTENT.primaryActionLabel}</span>
                <ArrowRight size={20} color="#ffffff" strokeWidth={2.2} />
              </button>

              <button
                type="button"
                className="secondary-explore-btn"
                onClick={exploreOtherRoute}
              >
                <Compass size={18} color="#24231f" strokeWidth={2} />
                <span>{ARCHIVE_RECONSTRUCTED_CONTENT.secondaryActionLabel}</span>
              </button>
            </section>
          </>
        )}
      </main>

      <EditorialFooter labelLeft="CONFLICTO Y ARTE" labelRight="Archivo reconstruido" />

      <style>{`
        .screen-container {
          display: flex;
          flex-direction: column;
          width: 100%;
          min-height: 100vh;
          background-color: var(--bg-primary);
        }

        .archive-content {
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding: 24px;
          flex: 1;
        }

        .archive-hero {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .status-badge-row {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background-color: #edf7f1;
          border: 1px solid #b6dec7;
          padding: 8px 12px;
          border-radius: var(--border-radius-sm);
          align-self: flex-start;
        }

        .status-pill {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 700;
          color: #1f6f4a;
          letter-spacing: 0.7px;
          text-transform: uppercase;
        }

        .status-pill.pending {
          color: var(--conflicto-accent);
        }

        .archive-title {
          font-size: 38px;
          font-weight: 400;
          color: var(--text-primary);
          line-height: 1.08;
          letter-spacing: -0.5px;
        }

        .martina-message-card {
          background-color: var(--conflicto-bg-soft);
          border-left: 3px solid var(--conflicto-accent);
          padding: 22px 20px;
          border-radius: 2px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .message-eyebrow {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          color: var(--conflicto-accent);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .message-text {
          font-size: 19px;
          font-weight: 400;
          color: var(--text-primary);
          line-height: 1.45;
        }

        .connected-stops-section {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .connected-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 8px;
          border-bottom: 1px solid var(--border-subtle);
        }

        .connected-eyebrow {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          color: var(--text-secondary);
          letter-spacing: 0.8px;
        }

        .connected-count {
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 600;
          color: var(--conflicto-accent);
        }

        .connected-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .connected-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 12px;
          background-color: #ffffff;
          border: 1px solid var(--border-subtle);
          border-radius: var(--border-radius-sm);
          text-align: left;
          transition: border-color var(--transition-fast);
        }

        .connected-item:hover {
          border-color: var(--conflicto-accent);
        }

        .connected-num {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background-color: var(--conflicto-bg-soft);
          color: var(--conflicto-accent);
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .connected-name {
          font-family: var(--font-sans);
          font-size: 13px;
          font-weight: 500;
          color: var(--text-primary);
          flex: 1;
        }

        .final-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-top: 6px;
        }

        .primary-finish-btn {
          height: 56px;
          background-color: var(--conflicto-accent);
          color: #ffffff;
          border-radius: var(--border-radius-sm);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 20px;
          width: 100%;
          font-family: var(--font-sans);
          font-size: 15px;
          font-weight: 600;
          transition: filter var(--transition-fast), transform var(--transition-fast);
        }

        .primary-finish-btn:hover {
          filter: brightness(1.06);
          transform: translateY(-1px);
        }

        .secondary-explore-btn {
          height: 52px;
          background-color: transparent;
          border: 1.5px solid var(--border-dark);
          color: var(--text-primary);
          border-radius: var(--border-radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          font-family: var(--font-sans);
          font-size: 14px;
          font-weight: 600;
          transition: background-color var(--transition-fast);
        }

        .secondary-explore-btn:hover {
          background-color: rgba(36, 35, 31, 0.05);
        }

        .archive-locked-card {
          border: 1px solid var(--border-subtle);
          border-radius: var(--border-radius-md);
          padding: 24px;
          background-color: var(--bg-secondary);
          display: flex;
          flex-direction: column;
          gap: 16px;
          align-items: flex-start;
        }

        .locked-icon-circle {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background-color: var(--conflicto-bg-soft);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .archive-locked-desc {
          font-family: var(--font-sans);
          font-size: 14px;
          color: var(--text-secondary);
          line-height: 1.5;
        }
      `}</style>
    </div>
  );
};
