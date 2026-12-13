import React, { useEffect, useState } from 'react';
import { TrainingVideo } from '../types/icwn';
import { ResilientImage } from './ResilientImage';

interface VideoPlayerModalProps {
  video: TrainingVideo | null;
  onClose: () => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({ video, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setIsPlaying(false);
    setProgress(0);
  }, [video]);

  useEffect(() => {
    if (!isPlaying || !video || video.videoUrl) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return prev + 2;
      });
    }, 200);
    return () => window.clearInterval(timer);
  }, [isPlaying, video]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-light-inverse-surface/60 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg max-w-xl w-full p-gutter-lg shadow-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div>
            <h3 id="video-modal-title" className="font-title text-title-lg text-light-on-surface">
              กำลังเล่นวิดีโอ
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              อัปโหลดโดย: {video.ward} · ความยาว {video.duration}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดวิดีโอ"
            className="w-9 h-9 rounded-full bg-light-surface-container flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {video.videoUrl ? (
          <div className="rounded-md overflow-hidden bg-light-inverse-surface border border-light-outline-variant">
            <video src={video.videoUrl} controls autoPlay className="w-full max-h-80 bg-black" />
          </div>
        ) : (
          <div className="relative bg-light-inverse-surface rounded-md h-64 overflow-hidden flex flex-col items-center justify-center gap-gutter-sm text-light-inverse-on-surface p-gutter-md text-center">
            <ResilientImage
              src={video.img}
              alt={video.title}
              className="absolute inset-0 w-full h-full object-cover opacity-25"
            />
            <div className="relative z-10 flex flex-col items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  if (progress >= 100) setProgress(0);
                  setIsPlaying((p) => !p);
                }}
                aria-label={isPlaying ? 'หยุดวิดีโอชั่วคราว' : 'เล่นวิดีโอ'}
                className="w-16 h-16 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shadow-md hover:bg-light-primary-container transition-colors"
              >
                <span className="material-symbols-outlined material-symbols-filled text-display-lg" aria-hidden="true">
                  {isPlaying ? 'pause' : 'play_arrow'}
                </span>
              </button>
              <p className="font-title text-title-md">
                {video.title} ({video.duration})
              </p>
              <p className="font-body text-body-md opacity-90">
                {isPlaying ? 'กำลังเล่นวิดีโอสาธิต...' : 'กดปุ่มเพื่อรับชมวิดีโอฝึกอบรมย้อนหลังในระบบ ICWN'}
              </p>
            </div>

            {/* Interactive Playback Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 p-gutter-md bg-gradient-to-t from-black/80 to-transparent z-10 flex items-center gap-gutter-sm">
              <span className="font-mono text-label-sm tabular-nums text-white">{progress}%</span>
              <input
                type="range"
                min={0}
                max={100}
                value={progress}
                aria-label="แถบเวลาวิดีโอ"
                onChange={(e) => setProgress(Number(e.target.value))}
                className="flex-1 accent-light-secondary-container cursor-pointer"
              />
              <span className="font-mono text-label-sm tabular-nums text-white">{video.duration}</span>
            </div>
          </div>
        )}

        <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
          <p className="font-title text-title-md text-light-on-surface">{video.title}</p>
          <p className="font-body text-body-md text-light-on-surface-variant">{video.description}</p>
        </div>
      </div>
    </div>
  );
};
