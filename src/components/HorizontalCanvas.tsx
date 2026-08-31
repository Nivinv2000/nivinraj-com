import React, { useRef, useState, useEffect, useCallback } from 'react';
import { useTypewriter } from '../hooks/useTypewriter';
import { VIDEO_PROJECTS, VideoProject, TOTAL_VIDEOS } from '../data/videos';
import { VideoModal } from './VideoModal';

const EMAIL_ADDRESS = "v.nivin2000@gmail.com";

// Typewriter Intro Options (Default option 1 active)
const TYPEWRITER_TEXT = "I do a lot of things for a living.";

interface VideoCardItemProps {
  video: VideoProject;
  isHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClick: () => void;
}

const VideoCardItem: React.FC<VideoCardItemProps> = ({
  video,
  isHovered,
  onMouseEnter,
  onMouseLeave,
  onClick,
}) => {
  const [thumbError, setThumbError] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<boolean>(false);

  return (
    <button
      type="button"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      className={`group flex-none w-[72vw] max-w-[280px] sm:w-[260px] md:w-[280px] h-[72vh] min-h-[420px] [max-height:500px]:h-[68vh] [max-height:500px]:min-h-0 flex flex-col justify-between bg-black/65 backdrop-blur-xl border border-white/15 p-4 sm:p-5 cursor-pointer text-left transition-all duration-300 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.85)] ${
        isHovered
          ? 'border-white shadow-[0_0_35px_rgba(255,255,255,0.15)] -translate-y-1'
          : 'hover:border-white/40'
      }`}
    >
      {/* Card Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-white/60">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-white font-semibold shrink-0">
            [{video.number}/{TOTAL_VIDEOS}]
          </span>
          <span className="text-white/30 shrink-0">//</span>
          <span className="uppercase text-[10px] text-white/80 truncate">{video.category}</span>
        </div>
        <span className="text-white/40 shrink-0 ml-1">{video.year}</span>
      </div>

      {/* Video Preview Aspect Container — wrapped in a flex-1 centering box so a shorter
          16:9 landscape preview centers within the available space instead of leaving
          an awkward gap only on one side (portrait 9:16 fills the space either way) */}
      <div className="flex-1 flex items-center justify-center my-2.5 min-h-0">
      <div className={`relative w-full overflow-hidden bg-black/80 border border-white/10 flex items-center justify-center ${
        video.aspectRatio === '16:9' ? 'aspect-video' : 'aspect-[9/16]'
      }`}>
        {/* Case 1: Thumbnail Available */}
        {!thumbError ? (
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            onError={() => setThumbError(true)}
            className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
              isHovered && !videoError ? 'opacity-0' : 'opacity-90'
            }`}
          />
        ) : (
          /* Case 2: Graceful Thumbnail Fallback (Solid dark card with clean typography) */
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent">
            <div className="w-10 h-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white/70 mb-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
            </div>
            <span className="text-[10px] tracking-wider uppercase text-white/60 font-medium">
              {video.category}
            </span>
            <span className="text-[9px] tracking-widest uppercase text-white/40 mt-0.5">
              PREVIEW COMING SOON
            </span>
          </div>
        )}

        {/* Hover Live Preview Video */}
        {isHovered && !videoError && (
          <video
            src={video.previewVideoUrl}
            autoPlay
            loop
            muted
            playsInline
            onError={() => setVideoError(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* Center Play Button Overlay (when not hovered or on fallback) */}
        {(!isHovered || videoError) && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-12 h-12 rounded-full border border-white/30 bg-black/60 backdrop-blur-xs flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
            </div>
          </div>
        )}

        {/* Duration Badge */}
        <div className="absolute bottom-2 right-2 px-2 py-0.5 text-[10px] font-medium tracking-wider bg-black/80 text-white border border-white/10">
          {video.duration}
        </div>
      </div>
      </div>

      {/* Video Details */}
      <div className="space-y-1 my-1">
        <h3 className="text-sm sm:text-base font-medium tracking-tight text-white group-hover:text-white/80 transition-colors line-clamp-1 leading-snug">
          {video.title}
        </h3>
        <p className="text-[11px] text-white/60 line-clamp-2 leading-relaxed font-normal">
          {video.description}
        </p>
      </div>

      {/* Card Bottom Tags & Watch Button */}
      <div className="mt-2 pt-2.5 border-t border-white/10 flex flex-col gap-2">
        <div className="flex flex-wrap gap-1">
          {video.tags.slice(0, 2).map((t, idx) => (
            <span
              key={idx}
              className="text-[9px] uppercase px-1.5 py-0.5 bg-white/5 text-white/70 border border-white/10 rounded-[2px]"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-white group-hover:text-white/90 transition-colors">
          <span>WATCH VIDEO</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </button>
  );
};

interface HorizontalCanvasProps {
  onHeroVisibilityChange?: (isHero: boolean) => void;
  onModalOpenChange?: (isOpen: boolean) => void;
}

export const HorizontalCanvas: React.FC<HorizontalCanvasProps> = ({
  onHeroVisibilityChange,
  onModalOpenChange,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const currentXRef = useRef<number>(0);
  const targetXRef = useRef<number>(0);
  const maxScrollRef = useRef<number>(0);
  const animationFrameRef = useRef<number>(0);
  const isHeroRef = useRef<boolean>(true);
  const onHeroVisibilityChangeRef = useRef(onHeroVisibilityChange);
  onHeroVisibilityChangeRef.current = onHeroVisibilityChange;

  const [selectedVideo, setSelectedVideo] = useState<VideoProject | null>(null);
  const [hoveredVideoId, setHoveredVideoId] = useState<string | null>(null);
  const [pillsVisible, setPillsVisible] = useState<boolean>(false);
  const [contactRevealed, setContactRevealed] = useState<boolean>(false);

  useEffect(() => {
    if (onModalOpenChange) {
      onModalOpenChange(!!selectedVideo);
    }
  }, [selectedVideo, onModalOpenChange]);

  // Form State
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Creator YouTube Video',
    budget: '',
    message: '',
  });

  const { displayed, done } = useTypewriter(TYPEWRITER_TEXT, {
    speed: 35,
    startDelay: 400,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setPillsVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Calculate max horizontal scroll distance
  const updateMaxScroll = useCallback(() => {
    if (!trackRef.current) return;
    const trackWidth = trackRef.current.scrollWidth;
    const viewportWidth = window.innerWidth;
    maxScrollRef.current = Math.max(0, trackWidth - viewportWidth);
  }, []);

  useEffect(() => {
    updateMaxScroll();
    window.addEventListener('resize', updateMaxScroll);
    return () => window.removeEventListener('resize', updateMaxScroll);
  }, [updateMaxScroll]);

  // Smooth inertial animation loop
  useEffect(() => {
    let active = true;

    const animate = () => {
      if (!active) return;

      const ease = 0.085;
      currentXRef.current += (targetXRef.current - currentXRef.current) * ease;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-currentXRef.current}px, 0, 0)`;
      }

      // Check hero visibility threshold (~10-12% of screen scroll)
      const isHero = currentXRef.current < (window.innerWidth * 0.12);
      if (isHero !== isHeroRef.current) {
        isHeroRef.current = isHero;
        if (onHeroVisibilityChangeRef.current) {
          onHeroVisibilityChangeRef.current(isHero);
        }
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      active = false;
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  // Intercept all wheel events
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      updateMaxScroll();

      const delta = e.deltaY !== 0 ? e.deltaY : e.deltaX;
      const speed = 1.1;

      targetXRef.current = Math.max(
        0,
        Math.min(maxScrollRef.current, targetXRef.current + delta * speed)
      );
    };

    let touchStartX = 0;
    let touchStartY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      if (e.target instanceof Element && e.target.closest('input, textarea, select, video, [data-native-scroll]')) return;
      if (e.touches.length > 0) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.target instanceof Element && e.target.closest('input, textarea, select, video, [data-native-scroll]')) return;
      if (e.touches.length > 0) {
        const touchCurrentX = e.touches[0].clientX;
        const touchCurrentY = e.touches[0].clientY;
        const deltaX = touchStartX - touchCurrentX;
        const deltaY = touchStartY - touchCurrentY;

        const delta = Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY;

        if (Math.abs(deltaX) > Math.abs(deltaY)) e.preventDefault();

        touchStartX = touchCurrentX;
        touchStartY = touchCurrentY;

        updateMaxScroll();
        targetXRef.current = Math.max(
          0,
          Math.min(maxScrollRef.current, targetXRef.current + delta * 1.5)
        );
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        updateMaxScroll();
        targetXRef.current = Math.min(maxScrollRef.current, targetXRef.current + 450);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        targetXRef.current = Math.max(0, targetXRef.current - 450);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [updateMaxScroll]);

  // 0: Hero, 1: Work (Reel), 2: About (Process), 3: Contact (Inquiry)
  const scrollToSlide = (index: number) => {
    updateMaxScroll();
    if (index === 0) {
      targetXRef.current = 0;
    } else if (index === 1) {
      targetXRef.current = window.innerWidth;
    } else if (index === 2) {
      targetXRef.current = maxScrollRef.current * 0.72;
    } else {
      targetXRef.current = maxScrollRef.current;
    }
  };

  useEffect(() => {
    (window as any).__scrollHorizontalTo = scrollToSlide;
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Project inquiry from ${formData.name}`);
    const body = encodeURIComponent([
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Project type: ${formData.projectType}`,
      `Budget: ${formData.budget || 'Not specified'}`,
      '',
      'Project vision & timeline:',
      formData.message || 'Not specified',
    ].join('\n'));

    // A static Vite site has no server to receive submissions. Open a real email
    // draft instead of falsely claiming an inquiry was delivered.
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="fixed inset-0 w-screen h-screen overflow-hidden bg-transparent text-white select-none z-10">
      
      {/* The Horizontal Continuous Track */}
      <div
        ref={trackRef}
        className="flex items-stretch h-screen flex-nowrap will-change-transform"
        style={{ width: 'max-content' }}
      >
        {/* ================================================================= */}
        {/* SLIDE 0: HERO (100vw) */}
        {/* ================================================================= */}
        <div className="flex-none w-screen h-screen flex flex-col justify-end pb-8 sm:pb-12 md:flex-row md:justify-between md:items-center md:pb-0 px-5 sm:px-10 md:px-16 lg:px-20 relative z-10 bg-transparent">
          {/* Left Hero Content */}
          <div className="w-full md:w-[420px] lg:w-[480px] relative z-10 space-y-4 sm:space-y-6">
            
            {/* Personal typewriter statement */}
            <p
              className="text-white font-normal min-h-[48px] leading-[1.2] sm:leading-[1.35]"
              style={{ fontSize: 'clamp(18px, 4.5vw, 30px)' }}
            >
              {displayed}
              {!done && (
                <span
                  className="inline-block w-[2px] h-[1.1em] bg-white align-middle ml-[2px] animate-blink"
                  aria-hidden="true"
                />
              )}
            </p>

            {/* The reel is the single first-screen action; the contact path lives at the end. */}
            <div
              id="pillsContainer"
              className="flex flex-col items-start sm:flex-row sm:flex-wrap gap-2 transition-all duration-400 ease-out"
              style={{
                opacity: pillsVisible ? 1 : 0,
                transform: pillsVisible ? 'translateY(0)' : 'translateY(8px)',
                transition: 'opacity 0.4s ease, transform 0.4s ease',
              }}
            >
              <button
                type="button"
                onClick={() => scrollToSlide(1)}
                className="group inline-flex min-h-11 items-center gap-3 justify-center border border-white/70 bg-white/95 text-black text-[10px] sm:text-xs uppercase tracking-[0.12em] px-4 sm:px-5 py-3 whitespace-nowrap hover:bg-transparent hover:text-white transition-colors duration-300 cursor-pointer focus:outline-none font-medium"
              >
                <span className="font-mono text-[9px] opacity-60">01</span>
                Watch selected work
                <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>

          </div>

          {/* Right Hero Content */}
          <div className="w-full md:w-[260px] lg:w-[320px] relative z-10 text-left md:text-right mt-6 md:mt-0">
            <p
              className="text-white font-normal leading-[1.35]"
              style={{
                fontSize: 'clamp(18px, 4.5vw, 30px)',
              }}
            >
              This corner is just about videos.
            </p>
          </div>
        </div>

        {/* ================================================================= */}
        {/* SLIDE 1: WORK — SELECTED VIDEO CARDS */}
        {/* ================================================================= */}
        <div className="flex flex-col justify-center px-5 sm:px-10 h-screen pt-16 sm:pt-20 pb-10 sm:pb-16">
          <div className="flex items-end justify-between mb-5 sm:mb-7 max-w-[720px]">
            <div>
              <p className="font-mono text-[10px] tracking-[0.18em] text-white/60 uppercase">Selected work / 05</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-heading tracking-tight">A few ways I make things move.</h2>
            </div>
            <div className="hidden sm:flex items-center gap-2 pb-1 font-mono text-[10px] tracking-[0.12em] text-white/60" aria-label="Five selected projects">
              <span>01</span>
              <span className="h-px w-12 bg-white/40" />
              <span>05</span>
            </div>
          </div>
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8 overflow-visible">
          {VIDEO_PROJECTS.map((video) => (
            <VideoCardItem
              key={video.id}
              video={video}
              isHovered={hoveredVideoId === video.id}
              onMouseEnter={() => setHoveredVideoId(video.id)}
              onMouseLeave={() => setHoveredVideoId(null)}
              onClick={() => setSelectedVideo(video)}
            />
          ))}
          </div>
        </div>

        {/* ================================================================= */}
        {/* SLIDE 2: ABOUT / HOW I WORK */}
        {/* ================================================================= */}
        <div className="flex items-center px-5 sm:px-8 h-screen pt-16 sm:pt-20 pb-10 sm:pb-16">
          <div data-native-scroll className="w-[calc(100vw-2.5rem)] max-w-[520px] sm:w-[480px] md:w-[520px] h-[78vh] [max-height:500px]:h-[76vh] overflow-y-auto flex flex-col justify-between bg-black/70 backdrop-blur-xl border border-white/15 p-5 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.85)] rounded-sm">
            <div className="border-b border-white/10 pb-3 text-xs text-white/50 flex justify-between">
              <span>[ABOUT]</span>
              <span>HOW I WORK</span>
            </div>

            <div className="space-y-5 my-auto py-2">
              {[
                {
                  num: '01',
                  title: 'You shoot, I edit',
                  desc: 'Send me your raw footage — phone, DSLR, or a full podcast studio recording. I turn it into something people actually finish watching.',
                },
                {
                  num: '02',
                  title: 'Built for brands & creators',
                  desc: 'From short-form social cuts to long-form podcast episodes, I edit for brands and creators who need consistent content, not a one-off video.',
                },
                {
                  num: '03',
                  title: 'Your footage, my craft',
                  desc: 'Pacing, sound design, color, motion graphics — I handle the craft so you can focus on shooting great material.',
                },
              ].map((step, idx) => (
                <div key={idx} className="border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2.5 mb-1">
                    <span className="text-xs font-bold text-white/90">{step.num}</span>
                    <h3 className="text-sm font-semibold uppercase text-white">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed pl-6">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-[11px] text-white/40 uppercase tracking-wider">
              EDITING · SOUND DESIGN · COLOR · PACING
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* SLIDE 3: CONTACT / INQUIRY BRIEF */}
        {/* ================================================================= */}
        <div className="flex items-center px-5 sm:px-8 pr-8 sm:pr-16 h-screen pt-16 sm:pt-20 pb-10 sm:pb-16">
          <div data-native-scroll className="w-[calc(100vw-2.5rem)] max-w-[620px] sm:w-[560px] md:w-[620px] h-[82vh] [max-height:500px]:h-[76vh] overflow-y-auto flex flex-col justify-between bg-black/70 backdrop-blur-xl border border-white/15 p-5 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.85)] rounded-sm">
            <div className="border-b border-white/10 pb-3 text-xs text-white/50 flex justify-between">
              <span>[CONTACT]</span>
              <span>START A PROJECT</span>
            </div>

            <div className="my-auto py-3">
              {!contactRevealed ? (
                <div className="py-6 sm:py-12 flex flex-col items-center justify-center text-center space-y-5">
                  <h2 className="text-3xl sm:text-4xl font-heading font-medium tracking-tight text-white">
                    Let's Connect
                  </h2>
                  <p className="text-xs sm:text-sm text-white/60 max-w-xs leading-relaxed">
                    Ready to turn raw footage into content people finish watching? Tap below to reach out.
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactRevealed(true)}
                    className="inline-flex min-h-11 items-center justify-center bg-white text-black font-semibold text-xs sm:text-sm px-8 py-3 rounded-full hover:bg-white/90 transition-all duration-300 transform hover:scale-105 cursor-pointer shadow-lg tracking-wide uppercase mt-2"
                  >
                    Let's Connect →
                  </button>
                </div>
              ) : (
                <div className="space-y-4 transition-all duration-500 ease-out opacity-100">
                  {/* Direct Contact Channels Bar */}
                  <div className="p-3 bg-white/5 border border-white/15 rounded flex flex-wrap items-center justify-between gap-3 text-xs">
                    {/* Clickable Email Link */}
                    <a
                      href={`mailto:${EMAIL_ADDRESS}`}
                      className="flex items-center gap-2 text-white hover:text-white/80 transition-colors font-medium"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                      </svg>
                      <span className="underline underline-offset-2">{EMAIL_ADDRESS}</span>
                    </a>

                    {/* Instagram Link (Placeholder) */}
                    <a
                      href="https://instagram.com/nivin.edits"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-white/90 hover:text-white transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                      </svg>
                      <span>@nivin.edits</span>
                      <span className="text-[9px] uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/40 px-1 py-0.5 rounded font-mono">
                        PLACEHOLDER
                      </span>
                    </a>
                  </div>

                  {/* Form */}
                  {formSubmitted ? (
                    <div className="text-center py-8 space-y-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-950 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
                        ✓
                      </div>
                      <h3 className="text-lg font-medium text-white">
                        Message Received
                      </h3>
                      <p className="text-xs text-white/60 max-w-xs mx-auto">
                        I'll review this and get back to you within 24 hours.
                      </p>
                      <button
                        type="button"
                        onClick={() => setFormSubmitted(false)}
                        className="px-3 py-1.5 border border-white/20 text-xs uppercase hover:bg-white hover:text-black transition-colors cursor-pointer"
                      >
                        Send Another
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] text-white/50 uppercase mb-1">
                            YOUR NAME
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Alex"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-3 py-2 text-xs bg-white/5 border border-white/15 text-white focus:outline-none focus:border-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-white/50 uppercase mb-1">
                            EMAIL ADDRESS
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="you@email.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-3 py-2 text-xs bg-white/5 border border-white/15 text-white focus:outline-none focus:border-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] text-white/50 uppercase mb-1">
                            PROJECT TYPE
                          </label>
                          <select
                            value={formData.projectType}
                            onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                            className="w-full px-2 py-2 text-xs bg-[#1A1A1E] border border-white/15 text-white focus:outline-none focus:border-white"
                          >
                            <option>Creator content / YouTube</option>
                            <option>Short-form social video</option>
                            <option>Brand campaign / launch</option>
                            <option>Not sure yet</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] text-white/50 uppercase mb-1">
                            BUDGET (OPTIONAL)
                          </label>
                          <input
                            type="text"
                            placeholder="Share a range if you have one"
                            value={formData.budget}
                            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                            className="w-full px-3 py-2 text-xs bg-white/5 border border-white/15 text-white focus:outline-none focus:border-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] text-white/50 uppercase mb-1">
                          PROJECT VISION & TIMELINE
                        </label>
                        <textarea
                          rows={3}
                          placeholder="Tell me about the timeline, target audience, reference videos..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-3 py-2 text-xs bg-white/5 border border-white/15 text-white focus:outline-none focus:border-white"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-white text-black text-xs font-semibold uppercase tracking-wider hover:bg-black hover:text-white border border-white transition-all cursor-pointer"
                      >
                        SEND INQUIRY →
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>

            <div className="border-t border-white/10 pt-3 flex items-center justify-between text-xs text-white/50">
              {contactRevealed ? (
                <a href={`mailto:${EMAIL_ADDRESS}`} className="hover:underline text-white font-medium">
                  {EMAIL_ADDRESS}
                </a>
              ) : (
                <span className="text-white/40">DIRECT CONTACT & INQUIRY</span>
              )}
              <span>© {new Date().getFullYear()} Nivin</span>
            </div>
          </div>
        </div>

      </div>

      {/* Video Modal Player */}
      <VideoModal
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
        onOpenInquiry={() => scrollToSlide(3)}
      />
    </div>
  );
};
