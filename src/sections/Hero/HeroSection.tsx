import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Github, Linkedin } from 'lucide-react';
import { RashiCharacter, type RashiPose } from '../../components/Character/RashiCharacter';
import { DoodleFlower, DoodleHeart, DoodleStar } from '../../components/Doodle/Doodles';
import { PROFILE } from '../../data/portfolio';
import { playSoftClick } from '../../utils/sound';

interface HeroSectionProps {
  soundEnabled: boolean;
}

/**
 * ROOM 1: Cozy Illustrated Bedroom & Desk
 * Desktop uses a compact scroll-driven sticky storybook stage (~165vh)
 * where Rashi notices the visitor -> closes laptop -> stands & stretches ->
 * walks toward the wooden door -> door swings open into the About Room.
 */
export function HeroSection({ soundEnabled }: HeroSectionProps) {
  const trackRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const handleScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const el = trackRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = el.offsetHeight - window.innerHeight;
        if (scrollable <= 0) {
          setProgress(0);
          return;
        }
        const raw = -rect.top / scrollable;
        setProgress(Math.max(0, Math.min(1, raw)));
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  let pose: RashiPose = 'typing';
  let speechText = '';

  if (progress >= 0.14 && progress < 0.32) {
    pose = 'noticed';
    speechText = 'Oh hi! Come on in';
  } else if (progress >= 0.32 && progress < 0.46) {
    pose = 'stretch';
    speechText = 'Let me show you around!';
  } else if (progress >= 0.46 && progress < 0.84) {
    pose = 'walk';
    speechText = 'This way →';
  } else if (progress >= 0.84) {
    pose = 'wave';
    speechText = 'Welcome to my notebook!';
  }

  const laptopCloseRatio = Math.max(0, Math.min(1, (progress - 0.18) / 0.16));
  const walkRatio = Math.max(0, Math.min(1, (progress - 0.44) / 0.38));
  const standLift = Math.max(0, Math.min(1, (progress - 0.32) / 0.12));
  const doorOpenRatio = Math.max(0, Math.min(1, (progress - 0.72) / 0.22));
  const cameraScale = 1 + doorOpenRatio * 0.05;
  const cameraShiftX = -doorOpenRatio * 24;
  const introFade = Math.max(0.32, 1 - Math.max(0, (progress - 0.58) / 0.42) * 0.68);

  const handleTourClick = () => {
    playSoftClick(soundEnabled);
    const el = trackRef.current;
    if (!el) return;
    if (window.innerWidth < 768) {
      document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const targetY = el.offsetTop + Math.max(240, (el.offsetHeight - window.innerHeight) * 0.92);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const handleSkipToAbout = () => {
    playSoftClick(soundEnabled);
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={trackRef}
      className="relative md:h-[168vh] pt-20 md:pt-0"
    >
      <div className="md:sticky md:top-0 md:h-screen w-full flex flex-col justify-center overflow-hidden">
        <div
          className="max-w-6xl w-full mx-auto px-5 sm:px-8 pt-6 pb-8 md:pt-20 md:pb-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 items-center will-change-transform"
          style={{
            transform: `translate3d(${cameraShiftX}px, 0, 0) scale(${cameraScale})`,
            transformOrigin: '78% 55%',
          }}
        >
          {/* Left Side: Strong Typographic Hierarchy */}
          <div
            className="md:col-span-5 flex flex-col items-start gap-3.5 z-10 transition-opacity duration-200"
            style={{ opacity: introFade }}
          >
            <div className="flex items-center gap-2">
              <DoodleStar className="w-4 h-4 anim-float" color="#f6e7b2" />
              <span className="font-hand text-[22px] text-[#6f60ab] leading-none">
                Welcome to my sketchbook
              </span>
            </div>

            <h1 className="text-[clamp(2.5rem,4.4vw,3.85rem)] font-bold tracking-tight leading-[1.06] text-[#382e2e]">
              <span className="block text-[0.72em] font-semibold text-[#5c4e4e] tracking-[-0.02em] mb-0.5">
                Hi, I&apos;m
              </span>
              <span className="font-hand text-[1.22em] font-bold text-[#c96f88] leading-none">
                {PROFILE.firstName}
              </span>{' '}
              <span aria-hidden="true" className="inline-block text-[0.68em] align-middle anim-sway">
                👋
              </span>
            </h1>

            <p className="text-[13.5px] sm:text-[14px] font-medium text-[#665858] leading-snug md:whitespace-nowrap">
              {PROFILE.roleLine}
            </p>

            <p className="text-[15.5px] sm:text-[16.5px] text-[#382e2e]/88 leading-relaxed max-w-[38ch]">
              {PROFILE.heroIntro}
            </p>

            {/* Small Handwritten Sticky Note */}
            <div className="relative bg-[#fcf4d9] border border-[#382e2e]/25 rounded-lg px-3.5 py-1.5 -rotate-1 shadow-[2px_3px_0_rgba(56,46,46,0.06)] mt-0.5">
              <span
                aria-hidden="true"
                className="washi-tape w-10 h-2.5 absolute -top-1.5 left-1/2 -translate-x-1/2 rotate-2 rounded-[2px]"
              />
              <p className="font-hand text-[21px] text-[#382e2e] leading-snug">
                &ldquo;{PROFILE.heroNote}&rdquo;
              </p>
            </div>

            {/* Refined Primary & Secondary Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleTourClick}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#f3c8d4] hover:bg-[#eeb8c7] text-[#382e2e] font-semibold text-sm rounded-xl border border-[#382e2e]/50 shadow-[2px_3px_0_rgba(56,46,46,0.08)] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0"
              >
                <span>Take a walk</span>
                <ArrowDown className="w-4 h-4" />
              </button>
              <a
                href="#projects"
                onClick={() => playSoftClick(soundEnabled)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#fffdf8] hover:bg-[#f5eee2] text-[#382e2e] font-semibold text-sm rounded-xl border border-[#382e2e]/28 shadow-[2px_3px_0_rgba(56,46,46,0.05)] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0"
              >
                <span>See Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Subtle Real Social Links */}
            <div className="flex items-center gap-4 pt-1 text-[#665858]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rashi's GitHub profile"
                onClick={() => playSoftClick(soundEnabled)}
                className="inline-flex items-center gap-1.5 text-xs font-medium hover:text-[#382e2e] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="text-[#382e2e]/20">·</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rashi's LinkedIn profile"
                onClick={() => playSoftClick(soundEnabled)}
                className="inline-flex items-center gap-1.5 text-xs font-medium hover:text-[#382e2e] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right Side: Illustrated Cozy Bedroom & Interactive Story Door */}
          <div className="md:col-span-7 relative w-full">
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] bg-[#fffdf8] sketch-border sketch-shadow-lg overflow-hidden">
              {/* Soft Cream Bedroom Wall */}
              <div className="absolute inset-0 bg-[#fbf5e9]" />

              {/* Diagonal Sunlight Beam */}
              <div
                aria-hidden="true"
                className="absolute -top-6 left-10 w-56 h-[120%] bg-[#f6e7b2]/24 rotate-12 pointer-events-none"
              />

              {/* Wooden Baseboard & Floor */}
              <div className="absolute inset-x-0 bottom-0 h-[24%] bg-[#e6d0b1] border-t-[1.5px] border-[#382e2e]/65" />
              <div className="absolute inset-x-0 bottom-[24%] h-2.5 bg-[#f5eee2] border-t border-[#382e2e]/25" />
              <svg
                viewBox="0 0 600 90"
                className="absolute inset-x-0 bottom-0 w-full h-[24%] opacity-28 pointer-events-none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M0 28h600M0 58h600M120 0l-24 90M260 0l-12 90M410 0l16 90M530 0l26 90" stroke="#7d593a" strokeWidth="1.2" />
              </svg>

              {/* Soft Cozy Rug under desk */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute bottom-[7%] left-[8%] w-[44%] h-[11%] bg-[#f3c8d4]/42 border border-dashed border-[#382e2e]/30 rounded-[50%]"
              />

              {/* Window on the Left Wall with subtle curtain sway */}
              <div className="absolute top-[11%] left-[6%] w-[24%] h-[36%] bg-[#dcecf7] border-[1.5px] border-[#382e2e]/65 rounded-xl overflow-hidden">
                <div className="absolute top-3 left-3 w-10 h-5 bg-[#fffdf8] rounded-full opacity-90 anim-float" />
                <div className="absolute top-7 right-3 w-8 h-4 bg-[#fffdf8] rounded-full opacity-80" />
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1.75px] bg-[#382e2e]/60" />
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1.75px] bg-[#382e2e]/60" />
                <div className="absolute inset-y-0 left-0 w-4 bg-[#f3c8d4]/80 border-r border-[#382e2e]/30 rounded-br-xl anim-curtain" />
                <div className="absolute inset-y-0 right-0 w-4 bg-[#f3c8d4]/80 border-l border-[#382e2e]/30 rounded-bl-xl anim-curtain" style={{ animationDelay: '1.2s' }} />
              </div>

              {/* Floating Shelf + Books + Swaying Plant */}
              <div className="absolute top-[15%] left-[37%] w-[25%] flex flex-col items-center">
                <div className="flex items-end justify-between w-full px-2 -mb-0.5">
                  <div className="flex items-end gap-[2px]">
                    <div className="w-2.5 h-7 bg-[#dad2f0] border border-[#382e2e]/65 rounded-[2px]" />
                    <div className="w-3 h-8 bg-[#f3c8d4] border border-[#382e2e]/65 rounded-[2px]" />
                    <div className="w-2.5 h-6 bg-[#cfe5d2] border border-[#382e2e]/65 rounded-[2px]" />
                  </div>
                  <div className="relative flex flex-col items-center anim-sway">
                    <svg viewBox="0 0 36 32" className="w-7 h-6 -mb-1" fill="none" aria-hidden="true">
                      <path d="M18 26c-8-2-12-9-10-15 6 0 10 5 10 15ZM18 26c8-2 12-9 10-15-6 0-10 5-10 15Z" fill="#b4dbb9" stroke="#382e2e" strokeWidth="1.4" strokeLinejoin="round" />
                      <path d="M18 26c0-10 0-16 0-20" stroke="#382e2e" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                    <div className="w-6 h-5 bg-[#e4b99e] border border-[#382e2e]/65 rounded-b-md" />
                  </div>
                </div>
                <div className="w-full h-2.5 bg-[#d8ba9a] border-[1.4px] border-[#382e2e]/65 rounded-sm" />
              </div>

              {/* Wall Doodles & Mini Poster */}
              <div className="hidden sm:flex absolute top-[31%] left-[38%] w-12 h-14 bg-[#fffdf8] border border-[#382e2e]/45 rounded-md -rotate-3 items-center justify-center shadow-xs">
                <DoodleHeart className="w-5 h-5" color="#f3c8d4" />
              </div>
              <div className="hidden sm:block absolute top-[29%] left-[53%] rotate-6">
                <DoodleFlower className="w-6 h-6 anim-float" petal="#dad2f0" center="#f6e7b2" />
              </div>
              <div className="hidden sm:block absolute top-[8%] right-[16%]">
                <DoodleStar className="w-5 h-5 anim-float" color="#f6e7b2" />
              </div>

              {/* Small Sticky Note on Wall */}
              <div className="hidden sm:flex absolute top-[39%] left-[49%] w-10 h-10 bg-[#f6e7b2] border border-[#382e2e]/45 rotate-3 items-center justify-center rounded-[4px] shadow-xs">
                <span className="font-hand text-sm font-bold text-[#382e2e] leading-none text-center">code!</span>
              </div>

              {/* Cozy Room Door (Right Side) */}
              <button
                type="button"
                onClick={handleSkipToAbout}
                aria-label="Enter the About notebook room"
                className="group absolute bottom-[24%] right-[7%] w-[21%] h-[58%] focus-visible:outline-offset-4"
                style={{ perspective: '650px' }}
              >
                <div className="absolute inset-0 bg-[#fffaf0] border-[1.75px] border-[#382e2e]/75 rounded-t-xl overflow-hidden flex flex-col items-center justify-center gap-1">
                  <span className="font-hand text-lg sm:text-xl text-[#6f60ab] font-bold px-1 text-center leading-tight">
                    Next room
                  </span>
                  <DoodleStar className="w-4 h-4" color="#f6e7b2" />
                </div>

                <div
                  className="absolute inset-0 bg-[#f5eee2] border-[1.75px] border-[#382e2e]/75 rounded-t-xl origin-left transition-transform duration-150 will-change-transform flex flex-col items-center justify-center gap-2 group-hover:-rotate-y-12"
                  style={{
                    transform: `rotateY(${-doorOpenRatio * 74}deg)`,
                  }}
                >
                  <div className="w-[68%] h-[34%] bg-[#e8dfd0]/70 border border-[#382e2e]/35 rounded-sm" />
                  <div className="w-[68%] h-[34%] bg-[#e8dfd0]/70 border border-[#382e2e]/35 rounded-sm" />
                  <span className="text-[11px] sm:text-xs font-semibold bg-[#fbe9ee] border border-[#382e2e]/40 px-2 py-0.5 rounded text-[#382e2e] -rotate-1">
                    About →
                  </span>
                  <span className="absolute right-2.5 top-[52%] w-2.5 h-2.5 rounded-full bg-[#f6e7b2] border border-[#382e2e]/65" />
                </div>
              </button>

              {/* Desk Chair */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute bottom-[22%] left-[19%] w-[10%] h-[22%] rounded-t-2xl bg-[#dad2f0] border-[1.5px] border-[#382e2e]/65"
              />
              <div
                aria-hidden="true"
                className="hidden md:block absolute bottom-[14%] left-[23.3%] w-1.5 h-[9%] bg-[#382e2e]/75"
              />

              {/* Floor Potted Plant near Door */}
              <div className="hidden sm:flex flex-col items-center absolute bottom-[21%] right-[30%] anim-sway pointer-events-none">
                <svg viewBox="0 0 40 38" className="w-9 h-8 -mb-1" fill="none" aria-hidden="true">
                  <path d="M20 34c-9-4-14-12-12-20 8 1 12 7 12 20ZM20 34c9-4 14-12 12-20-8 1-12 7-12 20Z" fill="#b4dbb9" stroke="#382e2e" strokeWidth="1.4" strokeLinejoin="round" />
                  <path d="M20 33c-3-12-2-20 0-27 3 7 4 15 0 27Z" fill="#cfe5d2" stroke="#382e2e" strokeWidth="1.3" strokeLinejoin="round" />
                </svg>
                <div className="w-8 h-7 bg-[#e9bfa8] border border-[#382e2e]/65 rounded-b-lg" />
              </div>

              {/* Rashi Character (Desktop responsive walk cycle) */}
              <div
                className="hidden md:block absolute bottom-[12%] left-[13%] w-[24%] z-20 will-change-transform pointer-events-none"
                style={{
                  transform: `translate3d(${walkRatio * 175}%, ${-standLift * 6}%, 0) scale(${
                    1 - doorOpenRatio * 0.08
                  })`,
                  opacity: doorOpenRatio > 0.92 ? 0.88 : 1,
                }}
              >
                {speechText && (
                  <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-[#fffdf8] border border-[#382e2e]/55 rounded-lg px-3 py-1 whitespace-nowrap shadow-xs anim-pop">
                    <span className="font-hand text-[19px] text-[#382e2e] leading-none">{speechText}</span>
                    <span
                      aria-hidden="true"
                      className="block w-2 h-2 bg-[#fffdf8] border-r border-b border-[#382e2e]/55 rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2"
                    />
                  </div>
                )}
                <RashiCharacter pose={pose} className="w-full h-auto" />
              </div>

              {/* Mobile Friendly Waving Rashi */}
              <div className="md:hidden absolute bottom-[14%] left-[16%] w-[34%] z-20 pointer-events-none">
                <RashiCharacter pose="wave" className="w-full h-auto" />
              </div>

              {/* Wooden Study Desk */}
              <div className="hidden md:block absolute bottom-[14%] left-[12%] w-[36%] h-[20%] z-30 pointer-events-none">
                <div className="relative w-full h-full">
                  {/* Steaming Mug */}
                  <div className="absolute -top-[28px] right-4 flex flex-col items-center">
                    <div className="flex gap-1 -mb-1">
                      <span className="w-0.5 h-3 bg-[#857672]/65 rounded-full anim-steam" />
                      <span className="w-0.5 h-2.5 bg-[#857672]/55 rounded-full anim-steam" style={{ animationDelay: '0.8s' }} />
                    </div>
                    <div className="relative w-6 h-6 bg-[#f6e7b2] border border-[#382e2e]/70 rounded-b-lg rounded-t-sm">
                      <span className="absolute -right-2 top-1 w-2.5 h-3 border border-[#382e2e]/70 rounded-r-full" />
                    </div>
                  </div>

                  {/* Glowing Laptop (closes on scroll) */}
                  <div className="absolute -top-[34px] left-1/2 -translate-x-1/2 flex flex-col items-center" style={{ perspective: '240px' }}>
                    <div
                      className="w-16 h-10 bg-[#c8e0f1] border-[1.5px] border-[#382e2e]/75 rounded-t-md origin-bottom flex items-center justify-center transition-transform duration-150 will-change-transform shadow-[0_0_18px_rgba(200,224,241,0.75)]"
                      style={{
                        transform: `rotateX(${laptopCloseRatio * 84}deg)`,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="w-8 h-3.5 rounded-sm bg-[#fffdf8] anim-glow"
                      />
                    </div>
                    <div className="w-20 h-2.5 bg-[#e5d8c8] border-[1.5px] border-[#382e2e]/75 rounded-sm" />
                  </div>

                  {/* Mini Notebooks */}
                  <div className="absolute -top-[14px] left-3 flex flex-col gap-[1px]">
                    <div className="w-11 h-2.5 bg-[#f3c8d4] border border-[#382e2e]/65 rounded-[2px]" />
                    <div className="w-12 h-2.5 bg-[#dad2f0] border border-[#382e2e]/65 rounded-[2px]" />
                  </div>

                  {/* Desk Surface & Legs */}
                  <div className="absolute inset-x-0 top-0 h-3.5 bg-[#d8ba9a] border-[1.5px] border-[#382e2e]/70 rounded-sm" />
                  <div className="absolute top-3 left-3 bottom-0 w-3 bg-[#caa882] border-[1.5px] border-[#382e2e]/65" />
                  <div className="absolute top-3 right-3 bottom-0 w-3 bg-[#caa882] border-[1.5px] border-[#382e2e]/65" />
                </div>
              </div>

              {/* Tiny scroll hint */}
              <div className="hidden md:flex items-center gap-1.5 absolute bottom-2.5 left-1/2 -translate-x-1/2 z-30">
                <span className="text-[11.5px] font-medium text-[#5c4e4e]">
                  {progress < 0.85 ? 'Scroll to walk with Rashi ↓' : 'Opening the notebook room…'}
                </span>
              </div>
            </div>

            {/* Subtle Story Progress Dots */}
            <div className="hidden md:flex items-center justify-center gap-2 mt-3" aria-hidden="true">
              {[0.12, 0.3, 0.45, 0.72, 0.9].map((stop, idx) => (
                <span
                  key={stop}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    progress >= stop - 0.12 ? 'w-5 bg-[#c96f88]' : 'w-1.5 bg-[#382e2e]/18'
                  }`}
                  title={`Step ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
