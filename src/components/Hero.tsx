import React, { useState, useEffect } from 'react';
import { useTypewriter } from '../hooks/useTypewriter';

interface HeroProps {
  onScrollToWork: () => void;
  onScrollToProcess: () => void;
  onScrollToContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onScrollToWork,
  onScrollToProcess,
  onScrollToContact,
}) => {
  const [pillsVisible, setPillsVisible] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const typewriterText =
    'I create films and high-retention content that people cannot scroll past. Now, what are we making?';

  const { displayed, done } = useTypewriter(typewriterText, {
    speed: 35,
    startDelay: 500,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setPillsVisible(true);
    }, 400);

    return () => clearTimeout(timer);
  }, []);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText('hello@nivin.co').then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section className="relative z-[1] min-h-screen w-full flex flex-col justify-end pb-12 md:justify-center md:pb-0 px-6 sm:px-12 md:px-16 overflow-hidden select-none">
      <div className="max-w-2xl relative z-10 space-y-6 pt-24 md:pt-0">
        
        {/* Roman Identity Tagline */}
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] animate-pulse" />
          <span className="font-roman text-xs tracking-widest-roman text-[#C9A84C] uppercase">
            PORTFOLIO ARCHIVE // NIVIN
          </span>
        </div>

        {/* Massive Personal Name Title */}
        <div className="space-y-1">
          <h1
            className="font-display italic font-light tracking-tight-display text-[#F5F0E6] leading-none"
            style={{ fontSize: 'clamp(3.5rem, 8vw, 6.5rem)' }}
          >
            Nivin
          </h1>
          <p className="font-roman text-xs sm:text-sm tracking-widest-roman text-[#9C9890] uppercase pt-1">
            FILMMAKER · DIRECTOR · VISUAL STORYTELLER
          </p>
        </div>

        {/* 1. Blurred Intro Label */}
        <div
          className="pointer-events-none select-none text-[#F5F0E6]/90 font-body font-normal leading-relaxed"
          style={{
            fontSize: 'clamp(16px, 3.5vw, 22px)',
            filter: 'blur(3px)',
          }}
        >
          Welcome to my private screening room.
          <br />
          Engineering unforgettable visuals and retention-led narratives.
        </div>

        {/* 2. Personal Typewriter Statement */}
        <p
          className="text-[#F5F0E6] font-body font-normal min-h-[56px] text-lg sm:text-2xl leading-snug"
        >
          {displayed}
          {!done && (
            <span
              className="inline-block w-[2px] h-[1.1em] bg-[#C9A84C] align-middle ml-[2px] animate-blink"
              aria-hidden="true"
            />
          )}
        </p>

        {/* 3. Action Pill Buttons */}
        <div
          className="flex flex-wrap gap-2.5 pt-2 transition-all duration-500 ease-out"
          style={{
            opacity: pillsVisible ? 1 : 0,
            transform: pillsVisible ? 'translateY(0)' : 'translateY(10px)',
          }}
        >
          <button
            type="button"
            onClick={onScrollToWork}
            className="inline-flex items-center justify-center bg-[#F5F0E6] text-[#0F0D0B] rounded-full text-xs sm:text-sm font-body font-medium px-5 py-2 hover:bg-[#C9A84C] hover:text-[#0F0D0B] transition-all duration-200 cursor-pointer shadow-lg"
          >
            Explore 10 Selected Films ↓
          </button>

          <button
            type="button"
            onClick={onScrollToProcess}
            className="inline-flex items-center justify-center bg-[#1A1714] text-[#F5F0E6] border border-[rgba(245,240,230,0.15)] rounded-full text-xs sm:text-sm font-body px-5 py-2 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-200 cursor-pointer"
          >
            Creative Process
          </button>

          <button
            type="button"
            onClick={onScrollToContact}
            className="inline-flex items-center justify-center bg-[#1A1714] text-[#F5F0E6] border border-[rgba(245,240,230,0.15)] rounded-full text-xs sm:text-sm font-body px-5 py-2 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-200 cursor-pointer"
          >
            Commission Brief
          </button>

          {/* Copy Email Button */}
          <button
            type="button"
            onClick={handleCopyEmail}
            title="Click to copy email address"
            className="inline-flex items-center justify-center text-[#F5F0E6] bg-transparent border border-[rgba(245,240,230,0.2)] rounded-full text-xs sm:text-sm font-body px-4 py-2 gap-2 hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-200 cursor-pointer"
          >
            <span>
              Reach me:{' '}
              <span className="underline underline-offset-2">
                {copied ? 'copied!' : 'hello@nivin.co'}
              </span>
            </span>

            {/* Copy SVG icon */}
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0 stroke-current"
            >
              <rect
                x="3.5"
                y="1.5"
                width="7"
                height="7"
                rx="1"
                strokeWidth="1.2"
              />
              <path
                d="M8.5 8.5V9.5C8.5 10.0523 8.05228 10.5 7.5 10.5H2.5C1.94772 10.5 1.5 10.0523 1.5 9.5V4.5C1.5 3.94772 1.94772 3.5 2.5 3.5H3.5"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Direct Scroll Down Prompt */}
        <div className="pt-6">
          <button
            type="button"
            onClick={onScrollToWork}
            className="flex items-center gap-2 text-xs font-roman text-[#9C9890] hover:text-[#C9A84C] uppercase tracking-widest transition-colors cursor-pointer"
          >
            <span>SCROLL TO ENTER FILM REEL</span>
            <span className="animate-bounce inline-block text-[#C9A84C]">↓</span>
          </button>
        </div>

      </div>
    </section>
  );
};
