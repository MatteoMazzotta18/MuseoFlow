import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Film, Maximize2 } from 'lucide-react';

interface VideoPlayerPlaceholderProps {
  title: string;
  description: string;
  totalDurationSeconds?: number;
  videoSrc?: string;
}

export const VideoPlayerPlaceholder: React.FC<VideoPlayerPlaceholderProps> = ({
  title,
  description,
  totalDurationSeconds = 48,
  videoSrc
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoSrc) return;
    let interval: number;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= totalDurationSeconds) {
            setIsPlaying(false);
            return 0;
          }
          return Math.min(prev + 1, totalDurationSeconds);
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, totalDurationSeconds, videoSrc]);

  const togglePlay = () => {
    if (videoSrc && videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    const targetTime = Math.round(ratio * totalDurationSeconds);
    setCurrentTime(targetTime);
    if (videoRef.current) {
      videoRef.current.currentTime = targetTime;
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const progressPercent = totalDurationSeconds > 0 ? (currentTime / totalDurationSeconds) * 100 : 0;

  return (
    <div className="video-player-wrapper" data-name="Recurso audiovisual · Vídeo">
      <div className="video-section-header">
        <div className="video-title-stack">
          <span className="video-eyebrow">RECURSO MULTIMEDIA · VÍDEO</span>
          <h3 className="video-section-title font-serif">{title}</h3>
        </div>
        <Film size={20} color="#24231f" strokeWidth={1.8} />
      </div>

      <p className="video-description">{description}</p>

      <div className={`video-stage-box ${isExpanded ? 'expanded' : ''}`}>
        <div className="video-viewport">
          {videoSrc ? (
            <video
              ref={videoRef}
              src={videoSrc}
              className="video-element"
              playsInline
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onEnded={() => {
                setIsPlaying(false);
                setCurrentTime(0);
              }}
            />
          ) : (
            <div className="video-pending-stage">
              <div className="video-pending-badge">Archivo de vídeo pendiente de incorporación</div>
              <p className="video-pending-title font-serif">{title}</p>
              <span className="video-pending-caption">
                {isPlaying
                  ? 'Previsualización temporal de archivo · Sin pista de vídeo cargada'
                  : 'Reproductor preparado para integrar el archivo audiovisual original'}
              </span>
            </div>
          )}
        </div>

        <div className="video-controls-bar">
          <button
            type="button"
            className="video-play-btn"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pausar vídeo' : 'Reproducir vídeo'}
          >
            {isPlaying ? (
              <Pause size={18} color="#ffffff" fill="#ffffff" />
            ) : (
              <Play size={18} color="#ffffff" fill="#ffffff" style={{ marginLeft: 2 }} />
            )}
          </button>

          <div className="video-timeline-col">
            <div
              className="video-track-hitbox"
              onClick={handleSeek}
              role="slider"
              aria-valuenow={currentTime}
              aria-valuemin={0}
              aria-valuemax={totalDurationSeconds}
              tabIndex={0}
            >
              <div className="video-track">
                <div className="video-progress" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>
            <div className="video-times">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(totalDurationSeconds)}</span>
            </div>
          </div>

          <button
            type="button"
            className="video-expand-btn"
            onClick={() => setIsExpanded((prev) => !prev)}
            title={isExpanded ? 'Reducir vista' : 'Ampliar vista'}
            aria-label={isExpanded ? 'Reducir vista' : 'Ampliar vista'}
          >
            <Maximize2 size={15} color="#fffdfa" />
          </button>
        </div>
      </div>

      <style>{`
        .video-player-wrapper {
          display: flex;
          flex-direction: column;
          gap: 10px;
          width: 100%;
        }

        .video-section-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
        }

        .video-title-stack {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .video-eyebrow {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          color: var(--conflicto-accent);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .video-section-title {
          font-size: 22px;
          font-weight: 400;
          color: var(--text-primary);
          line-height: 1.2;
        }

        .video-description {
          font-family: var(--font-sans);
          font-size: 13px;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .video-stage-box {
          background-color: var(--bg-dark);
          border-radius: var(--border-radius-sm);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          width: 100%;
          border: 1px solid #3a3832;
        }

        .video-viewport {
          width: 100%;
          height: 185px;
          background: radial-gradient(circle at center, #33312b 0%, #1d1c19 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 18px;
          transition: height var(--transition-normal);
        }

        .video-stage-box.expanded .video-viewport {
          height: 250px;
        }

        .video-element {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .video-pending-stage {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 10px;
          max-width: 290px;
        }

        .video-pending-badge {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          color: #fceaf2;
          background-color: rgba(178, 45, 110, 0.35);
          border: 1px solid rgba(178, 45, 110, 0.7);
          padding: 4px 10px;
          border-radius: 9999px;
          letter-spacing: 0.4px;
        }

        .video-pending-title {
          font-size: 18px;
          color: #fffdfa;
          line-height: 1.25;
        }

        .video-pending-caption {
          font-family: var(--font-sans);
          font-size: 11px;
          color: #d7d2c7;
          line-height: 1.4;
        }

        .video-controls-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 14px;
          background-color: #1c1b18;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        .video-play-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background-color: var(--conflicto-accent);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: transform var(--transition-fast);
        }

        .video-play-btn:hover {
          transform: scale(1.05);
        }

        .video-timeline-col {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .video-track-hitbox {
          height: 14px;
          display: flex;
          align-items: center;
          cursor: pointer;
        }

        .video-track {
          width: 100%;
          height: 3px;
          background-color: #55524c;
          border-radius: 2px;
          overflow: hidden;
        }

        .video-progress {
          height: 100%;
          background-color: var(--conflicto-accent);
        }

        .video-times {
          display: flex;
          justify-content: space-between;
          font-family: var(--font-sans);
          font-size: 10px;
          color: #d7d2c7;
        }

        .video-expand-btn {
          width: 32px;
          height: 32px;
          border-radius: 4px;
          background: rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .video-expand-btn:hover {
          background: rgba(255, 255, 255, 0.16);
        }
      `}</style>
    </div>
  );
};
