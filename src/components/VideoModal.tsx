import React, { useEffect, useRef, useState } from 'react';
import { VideoProject, TOTAL_VIDEOS } from '../data/videos';

interface VideoModalProps {
  video: VideoProject | null;
  onClose: () => void;
  onOpenInquiry?: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ video, onClose, onOpenInquiry }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState<boolean>(false);

  useEffect(() => {
    setVideoError(false);
  }, [video]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (video) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/85 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className={`relative z-10 w-full bg-[#0D0D0E] border border-white/20 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] text-white rounded-sm ${
          video.aspectRatio === '16:9' ? 'max-w-2xl' : 'max-w-[340px]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-black/60 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">
              PROJECT [{video.number}/{TOTAL_VIDEOS}]
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-2 py-1 border border-white/20 hover:bg-white hover:text-black transition-colors uppercase text-[10px] cursor-pointer"
          >
            ✕ Close
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-5 space-y-5">
          {/* Video Player or Graceful Fallback */}
          <div className={`relative w-full bg-black border border-white/10 overflow-hidden flex items-center justify-center ${
            video.aspectRatio === '16:9' ? 'aspect-video' : 'aspect-[9/16]'
          }`}>
            {!videoError ? (
              <video
                ref={videoRef}
                src={video.fullVideoUrl}
                controls
                autoPlay
                onError={() => setVideoError(true)}
                className={`w-full h-full ${video.aspectRatio === '16:9' ? 'object-contain' : 'object-cover'}`}
              />
            ) : (
              <div className="flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-white/[0.04] to-transparent w-full h-full">
                <div className="w-12 h-12 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white/70 mb-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                  </svg>
                </div>
                <div className="text-xs font-medium text-white tracking-wide uppercase">
                  Full Video Coming Soon
                </div>
                <div className="text-[10px] text-white/40 mt-1 max-w-[200px]">
                  Place <span className="text-white/70 font-mono">{video.number}.mp4</span> in <span className="text-white/70 font-mono">public/videos/</span> to view.
                </div>
              </div>
            )}
          </div>

          {/* Video Information (Stacked) */}
          <div className="flex flex-col gap-5">
            {/* Title & Description */}
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-white">
                {video.title}
              </h2>
              <p className="text-xs text-white/70 leading-relaxed font-normal">
                {video.description}
              </p>

              {/* Tags */}
              {video.tags && video.tags.length > 0 && (
                <div className="pt-2">
                  <div className="flex flex-wrap gap-2">
                    {video.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] uppercase px-2 py-1 bg-white/5 text-white/80 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Project Info */}
            <div className="bg-white/5 border border-white/10 p-4 space-y-3 rounded-sm">
              <div className="text-[10px] font-semibold text-white uppercase border-b border-white/10 pb-2">
                PROJECT DETAILS
              </div>

              <div className="space-y-2 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-white/50">FORMAT:</span>
                  <span className="font-medium text-white">{video.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/50">RUNTIME:</span>
                  <span className="font-medium text-white">{video.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/50">YEAR:</span>
                  <span className="font-medium text-white">{video.year}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  if (onOpenInquiry) {
                    onOpenInquiry();
                  }
                }}
                className="w-full mt-3 py-2 bg-white text-black text-[11px] font-semibold uppercase tracking-wider hover:bg-black hover:text-white border border-white transition-all cursor-pointer"
              >
                Discuss a Project →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
