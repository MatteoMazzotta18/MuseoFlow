import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle, AlertCircle, Lock, X, FileText } from 'lucide-react';
import { Header } from '../common/Header';
import { ProgressBar } from '../common/ProgressBar';
import { AudioPlayer } from '../common/AudioPlayer';
import { VideoPlayerPlaceholder } from '../common/VideoPlayerPlaceholder';
import { ImageComparisonGallery } from '../common/ImageComparisonGallery';
import { EditorialFooter } from '../common/EditorialFooter';
import { useMuseum } from '../../context/MuseumContext';
import { CONFLICTO_STOPS } from '../../data/conflictoStops';

interface ScreenStopDetailProps {
  stopNumber: number;
}

export const ScreenStopDetail: React.FC<ScreenStopDetailProps> = ({ stopNumber }) => {
  const {
    stopAnswers,
    submittedStops,
    selectStopAnswer,
    submitStopAnswer,
    reviewStopAnswer,
    goToScreen
  } = useMuseum();

  const [isDocModalOpen, setIsDocModalOpen] = useState(false);

  useEffect(() => {
    setIsDocModalOpen(false);
  }, [stopNumber]);

  const stop = CONFLICTO_STOPS[stopNumber];
  if (!stop) return null;

  const selectedAnswer = stopAnswers[stop.stopNumber] ?? null;
  const isSubmitted = submittedStops.includes(stop.stopNumber);
  const isAnswerCorrect = isSubmitted && selectedAnswer === stop.correctKey;
  const correctOption = stop.options.find((opt) => opt.key === stop.correctKey);

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    submitStopAnswer(stop.stopNumber);
  };

  return (
    <div
      className="screen-container screen-fade-enter"
      data-name={`Parada ${stop.numberStr} · ${stop.title}`}
    >
      <Header showBack={true} showMap={true} />

      <main className="stop-content" data-name={`Parada ${stop.numberStr}`}>
        <ProgressBar
          routeName="CONFLICTO"
          currentStop={stop.stopNumber}
          totalStops={10}
          isCompleted={isSubmitted}
          accentColor="#b22d6e"
        />

        {/* 1. Número y título */}
        <section className="stop-header" data-name="Número y título de la parada">
          <span className="stop-eyebrow">PARADA {stop.numberStr}</span>
          <h1 className="stop-title font-serif">{stop.title}</h1>
        </section>

        {/* 2. Obra principal y autor */}
        <section className="artwork-stimulus" data-name="Obra principal y autor">
          <div className="artwork-frame">
            {stop.artworkImageSrc ? (
              <img
                src={stop.artworkImageSrc}
                alt={stop.artworkPrincipal}
                className="artwork-img"
              />
            ) : (
              <div className="artwork-archival-placeholder">
                <span className="archival-badge">Obra principal · Archivo IVAM</span>
                <p className="archival-work-title font-serif">{stop.artworkName}</p>
                <p className="archival-work-author">{stop.artworkAuthorYear}</p>
                <span className="archival-pending-note">
                  Reproducción visual original pendiente de incorporación
                </span>
              </div>
            )}
          </div>
          <p className="artwork-caption">
            <strong>Obra principal:</strong> {stop.artworkPrincipal}
          </p>
        </section>

        {/* 3. Documento recuperado */}
        <section className="recovered-doc-box" data-name="Documento recuperado">
          <span className="doc-eyebrow">{stop.documentLabel}</span>
          <p className="narrative-text">{stop.documentText}</p>
        </section>

        {/* 4. Pregunta, 5. Consigna y 6. Opciones */}
        <section className="qa-section" data-name="Pregunta y respuestas">
          <h2 className="question-title font-serif">{stop.question}</h2>
          <p className="instruction-text">{stop.instruction}</p>

          <div className="options-group" data-name="Tres opciones de respuesta">
            {stop.options.map((option) => {
              const isSelected = selectedAnswer === option.key;
              const isOptionCorrect = option.key === stop.correctKey;

              let stateClass = '';
              if (!isSubmitted && isSelected) {
                stateClass = 'selected';
              } else if (isSubmitted) {
                if (isOptionCorrect) {
                  stateClass = 'correct-state';
                } else if (isSelected && !isOptionCorrect) {
                  stateClass = 'incorrect-state';
                }
              }

              return (
                <button
                  key={option.key}
                  type="button"
                  disabled={isSubmitted}
                  className={`answer-option-card ${stateClass}`}
                  onClick={() => selectStopAnswer(stop.stopNumber, option.key)}
                  data-name={`Opción ${option.key}`}
                >
                  <div className="option-marker">
                    <span className="marker-letter">{option.key}</span>
                  </div>
                  <p className="option-label">{option.text}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 7. Botón «Enviar respuesta» */}
        {!isSubmitted && (
          <section className="submission-section" data-name="Confirmación de respuesta">
            <button
              type="button"
              className={`submit-action-btn ${selectedAnswer ? 'ready' : 'disabled'}`}
              onClick={handleSubmit}
              disabled={!selectedAnswer}
            >
              <span className="submit-label">Enviar respuesta</span>
              <div className="btn-icon">
                <ArrowRight size={20} color="#ffffff" strokeWidth={2.2} />
              </div>
            </button>
            <p className="locked-hint">
              <Lock size={12} color="#69665e" />
              <span>Selecciona una opción y envía tu respuesta para continuar.</span>
            </p>
          </section>
        )}

        {/* 8. Retroalimentación educativa + 9. Recurso multimedia + 10. Documento adicional + 11. Continuar */}
        {isSubmitted && (
          <div className="post-answer-flow screen-fade-enter">
            <section
              className={`feedback-card ${isAnswerCorrect ? 'is-correct' : 'is-incorrect'}`}
              data-name="Retroalimentación educativa"
            >
              <div className="card-status-header">
                {isAnswerCorrect ? (
                  <CheckCircle size={18} color="#1f6f4a" strokeWidth={2.4} />
                ) : (
                  <AlertCircle size={18} color="#b22d6e" strokeWidth={2.4} />
                )}
                <span className="status-label">
                  {isAnswerCorrect
                    ? `RESPUESTA CORRECTA · ${selectedAnswer}`
                    : `RESPUESTA INCORRECTA · ELEGISTE ${selectedAnswer} · CORRECTA: ${stop.correctKey}`}
                </span>
              </div>

              <h3 className="feedback-heading font-serif">{stop.feedbackHeading}</h3>

              {correctOption && (
                <div className="reference-box">
                  <span className="reference-tag">Respuesta correcta · {correctOption.key}</span>
                  <p className="reference-text">{correctOption.text}</p>
                </div>
              )}

              <p className="feedback-body">{stop.feedbackText}</p>

              <button
                type="button"
                className="review-answer-link"
                onClick={() => reviewStopAnswer(stop.stopNumber)}
              >
                Revisar mi respuesta
              </button>
            </section>

            {/* 9. Recurso multimedia */}
            <section className="multimedia-block" data-name="Recurso multimedia">
              {stop.multimedia.type === 'audio' && (
                <AudioPlayer
                  heading={stop.multimedia.title}
                  title={`${stop.title} · Audio`}
                  subtitle={stop.multimedia.description}
                  totalDurationSeconds={stop.multimedia.durationSeconds || 45}
                  audioSrc={stop.multimedia.src}
                  pendingNotice="Recurso de audio original pendiente de incorporación. Puedes leer la explicación completa en pantalla."
                />
              )}

              {stop.multimedia.type === 'video' && (
                <VideoPlayerPlaceholder
                  title={stop.multimedia.title}
                  description={stop.multimedia.description}
                  totalDurationSeconds={stop.multimedia.durationSeconds || 48}
                  videoSrc={stop.multimedia.src}
                />
              )}

              {stop.multimedia.type === 'gallery' && (
                <ImageComparisonGallery
                  title={stop.multimedia.title}
                  description={stop.multimedia.description}
                  items={stop.multimedia.galleryItems || []}
                />
              )}
            </section>

            {/* 10. Documento adicional */}
            <section
              className="extra-document-card"
              onClick={() => setIsDocModalOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsDocModalOpen(true);
                }
              }}
              data-name="Documento adicional"
            >
              <span className="doc-type">DOCUMENTO ADICIONAL</span>
              <h3 className="doc-title font-serif">{stop.additionalDocument.title}</h3>
              <span className="doc-link">Ver ficha del documento y su contexto →</span>
            </section>

            {/* 11. Botón para continuar */}
            <section className="continue-journey-block" data-name="Continuar el recorrido">
              <button
                type="button"
                className="continue-btn"
                onClick={() => goToScreen(stop.nextScreen)}
              >
                <span className="continue-label">{stop.nextLabel}</span>
                <div className="btn-icon">
                  <ArrowRight size={20} color="#ffffff" strokeWidth={2.2} />
                </div>
              </button>
              <p className="next-stop-hint">{stop.nextHint}</p>
            </section>
          </div>
        )}
      </main>

      <EditorialFooter labelLeft="RUTA CONFLICTO" labelRight="Recorrido narrativo" />

      {/* Modal de Documento Adicional */}
      {isDocModalOpen && (
        <div className="doc-modal-backdrop" onClick={() => setIsDocModalOpen(false)}>
          <div
            className="doc-modal-card screen-fade-enter"
            onClick={(e) => e.stopPropagation()}
            data-name="Ficha de documento adicional"
          >
            <div className="doc-modal-top">
              <span className="doc-modal-eyebrow">
                PARADA {stop.numberStr} · DOCUMENTO ADICIONAL
              </span>
              <button
                type="button"
                className="doc-modal-close"
                onClick={() => setIsDocModalOpen(false)}
                aria-label="Cerrar documento adicional"
              >
                <X size={18} color="#24231f" />
              </button>
            </div>

            <div className="doc-modal-icon-row">
              <FileText size={18} color="#b22d6e" />
              <span className="doc-modal-tag">Referencia archivística complementaria</span>
            </div>

            <h3 className="doc-modal-title font-serif">{stop.additionalDocument.title}</h3>

            <p className="doc-modal-body">{stop.additionalDocument.contextNote}</p>

            <div className="doc-modal-pending">
              Reproducción documental adicional pendiente de incorporación en archivo digital.
            </div>

            <button
              type="button"
              className="doc-modal-btn"
              onClick={() => setIsDocModalOpen(false)}
            >
              Volver a la parada {stop.numberStr}
            </button>
          </div>
        </div>
      )}

      <style>{`
        .screen-container {
          display: flex;
          flex-direction: column;
          width: 100%;
          min-height: 100vh;
          background-color: var(--bg-primary);
        }

        .stop-content {
          display: flex;
          flex-direction: column;
          gap: 22px;
          padding: 24px;
          flex: 1;
        }

        .stop-header {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .stop-eyebrow {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          color: var(--conflicto-accent);
          letter-spacing: 1.2px;
          text-transform: uppercase;
        }

        .stop-title {
          font-size: 29px;
          font-weight: 400;
          color: var(--text-primary);
          line-height: 1.15;
        }

        .artwork-stimulus {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
        }

        .artwork-frame {
          min-height: 220px;
          border-radius: var(--border-radius-sm);
          border: 1px solid var(--conflicto-border);
          overflow: hidden;
          background-color: #24231f;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .artwork-img {
          width: 100%;
          height: 307px;
          object-fit: cover;
        }

        .artwork-archival-placeholder {
          padding: 28px 22px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 10px;
          background: radial-gradient(circle at top, #312f2a 0%, #24231f 100%);
          width: 100%;
          min-height: 220px;
          justify-content: center;
        }

        .archival-badge {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: #fceaf2;
          background-color: rgba(178, 45, 110, 0.35);
          border: 1px solid rgba(178, 45, 110, 0.7);
          padding: 4px 10px;
          border-radius: 9999px;
        }

        .archival-work-title {
          font-size: 23px;
          color: #fffdfa;
          line-height: 1.2;
        }

        .archival-work-author {
          font-family: var(--font-sans);
          font-size: 13px;
          color: #d7d2c7;
        }

        .archival-pending-note {
          font-family: var(--font-sans);
          font-size: 11px;
          color: #b5b0a5;
          margin-top: 4px;
        }

        .artwork-caption {
          font-family: var(--font-sans);
          font-size: 11px;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .recovered-doc-box {
          background-color: var(--bg-secondary);
          border-left: 3px solid var(--border-dark);
          padding: 16px 18px;
          border-radius: 2px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .doc-eyebrow {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          color: var(--conflicto-accent);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .narrative-text {
          font-family: var(--font-sans);
          font-size: 14px;
          font-weight: 400;
          color: var(--text-primary);
          line-height: 1.55;
        }

        .qa-section {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-top: 4px;
        }

        .question-title {
          font-size: 28px;
          font-weight: 400;
          color: var(--text-primary);
          line-height: 1.14;
        }

        .instruction-text {
          font-family: var(--font-sans);
          font-size: 14px;
          font-weight: 400;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-top: -4px;
        }

        .options-group {
          display: flex;
          flex-direction: column;
          gap: 10px;
          width: 100%;
        }

        .answer-option-card {
          min-height: 76px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px;
          border-radius: var(--border-radius-sm);
          background-color: #ffffff;
          border: 1.5px solid #ded7d0;
          text-align: left;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .answer-option-card:not(:disabled):hover {
          border-color: #b22d6e;
          transform: translateY(-1px);
        }

        .answer-option-card:disabled {
          cursor: default;
        }

        .answer-option-card.selected {
          border-color: #b22d6e;
          background-color: var(--conflicto-bg-soft);
          box-shadow: 0 2px 8px rgba(178, 45, 110, 0.12);
        }

        .answer-option-card.correct-state {
          border-color: #1f6f4a;
          background-color: #edf7f1;
        }

        .answer-option-card.incorrect-state {
          border-color: #b22d6e;
          background-color: var(--conflicto-bg-soft);
        }

        .option-marker {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 1px solid var(--border-subtle);
          background-color: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all var(--transition-fast);
        }

        .answer-option-card.selected .option-marker,
        .answer-option-card.incorrect-state .option-marker {
          border-color: var(--conflicto-accent);
          background-color: var(--conflicto-accent);
        }

        .answer-option-card.correct-state .option-marker {
          border-color: #1f6f4a;
          background-color: #1f6f4a;
        }

        .marker-letter {
          font-family: var(--font-sans);
          font-size: 11px;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .answer-option-card.selected .marker-letter,
        .answer-option-card.correct-state .marker-letter,
        .answer-option-card.incorrect-state .marker-letter {
          color: #ffffff;
          font-weight: 600;
        }

        .option-label {
          font-family: var(--font-sans);
          font-size: 14px;
          font-weight: 400;
          color: var(--text-primary);
          line-height: 1.45;
          flex: 1;
        }

        .submission-section {
          display: flex;
          flex-direction: column;
          gap: 10px;
          width: 100%;
          margin-top: 4px;
        }

        .submit-action-btn {
          height: 56px;
          border-radius: var(--border-radius-sm);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 20px;
          width: 100%;
          transition: all var(--transition-fast);
        }

        .submit-action-btn.ready {
          background-color: var(--conflicto-accent);
          cursor: pointer;
        }

        .submit-action-btn.ready:hover {
          filter: brightness(1.05);
          transform: translateY(-1px);
        }

        .submit-action-btn.disabled {
          background-color: #78736b;
          cursor: not-allowed;
          opacity: 0.85;
        }

        .submit-label {
          font-family: var(--font-sans);
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
        }

        .btn-icon {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .locked-hint {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          font-family: var(--font-sans);
          font-size: 11px;
          color: var(--text-secondary);
          text-align: center;
        }

        .post-answer-flow {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .feedback-card {
          background-color: var(--conflicto-bg-soft);
          border-left: 3px solid var(--conflicto-accent);
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          border-radius: 2px;
        }

        .feedback-card.is-correct {
          background-color: #edf7f1;
          border-left-color: #1f6f4a;
        }

        .card-status-header {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .status-label {
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 600;
          color: var(--conflicto-accent);
          letter-spacing: 0.5px;
        }

        .feedback-card.is-correct .status-label {
          color: #1f6f4a;
        }

        .feedback-heading {
          font-size: 24px;
          font-weight: 400;
          color: var(--text-primary);
          line-height: 1.2;
        }

        .reference-box {
          background-color: rgba(255, 253, 250, 0.85);
          border: 1px solid var(--border-subtle);
          border-radius: var(--border-radius-sm);
          padding: 12px 14px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .reference-tag {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .reference-text {
          font-family: var(--font-serif);
          font-size: 16px;
          color: var(--text-primary);
          line-height: 1.35;
        }

        .feedback-body {
          font-family: var(--font-sans);
          font-size: 13.5px;
          color: var(--text-primary);
          line-height: 1.55;
        }

        .review-answer-link {
          align-self: flex-start;
          font-family: var(--font-sans);
          font-size: 12px;
          font-weight: 600;
          color: var(--conflicto-accent);
          text-decoration: underline;
          text-underline-position: from-font;
        }

        .multimedia-block {
          display: flex;
          flex-direction: column;
          width: 100%;
        }

        .extra-document-card {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-subtle);
          border-radius: var(--border-radius-sm);
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .extra-document-card:hover {
          border-color: var(--conflicto-accent);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(178, 45, 110, 0.08);
        }

        .doc-type {
          font-family: var(--font-sans);
          font-size: 10px;
          color: var(--text-secondary);
          letter-spacing: 0.5px;
        }

        .doc-title {
          font-size: 20px;
          font-weight: 400;
          color: var(--conflicto-accent);
          text-decoration: underline;
          text-underline-position: from-font;
          line-height: 1.25;
        }

        .doc-link {
          font-family: var(--font-sans);
          font-size: 12px;
          color: var(--conflicto-accent);
          line-height: 1.5;
        }

        .continue-journey-block {
          display: flex;
          flex-direction: column;
          gap: 10px;
          width: 100%;
          margin-top: 4px;
        }

        .continue-btn {
          height: 56px;
          background-color: var(--conflicto-accent);
          border-radius: var(--border-radius-sm);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 20px;
          width: 100%;
          transition: filter var(--transition-fast), transform var(--transition-fast);
        }

        .continue-btn:hover {
          filter: brightness(1.05);
          transform: translateY(-1px);
        }

        .continue-label {
          font-family: var(--font-sans);
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
          text-align: left;
        }

        .next-stop-hint {
          font-family: var(--font-sans);
          font-size: 10px;
          color: var(--text-secondary);
          text-align: center;
        }

        .doc-modal-backdrop {
          position: fixed;
          inset: 0;
          background-color: rgba(36, 35, 31, 0.65);
          backdrop-filter: blur(3px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 105;
          padding: 20px;
        }

        .doc-modal-card {
          background-color: var(--bg-primary);
          border: 1px solid var(--border-light);
          border-radius: var(--border-radius-md);
          padding: 24px;
          width: 100%;
          max-width: 360px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.22);
        }

        .doc-modal-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .doc-modal-eyebrow {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          color: var(--conflicto-accent);
          letter-spacing: 0.8px;
        }

        .doc-modal-close {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: rgba(36, 35, 31, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .doc-modal-icon-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .doc-modal-tag {
          font-family: var(--font-sans);
          font-size: 11px;
          color: var(--text-secondary);
        }

        .doc-modal-title {
          font-size: 24px;
          font-weight: 400;
          color: var(--text-primary);
          line-height: 1.2;
        }

        .doc-modal-body {
          font-family: var(--font-sans);
          font-size: 13.5px;
          color: var(--text-primary);
          line-height: 1.55;
        }

        .doc-modal-pending {
          background-color: var(--bg-secondary);
          border: 1px dashed var(--border-subtle);
          border-radius: var(--border-radius-sm);
          padding: 12px;
          font-family: var(--font-sans);
          font-size: 11px;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .doc-modal-btn {
          height: 48px;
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
