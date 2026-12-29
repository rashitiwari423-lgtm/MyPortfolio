import { useRef, useState, type FormEvent } from 'react';
import { Check, Copy, Download, Github, Linkedin, Mail, Send } from 'lucide-react';
import {
  easeOutCubic,
  lerp,
  segment,
  useScrollProgress,
} from '../../animations/scrollAnimations';
import { RashiCharacter } from '../../components/Character/RashiCharacter';
import { DoodleHeart, DoodleStar } from '../../components/Doodle/Doodles';
import { PROFILE } from '../../data/portfolio';
import { playSoftChime, playSoftClick } from '../../utils/sound';

interface ContactSectionProps {
  soundEnabled: boolean;
}

/**
 * ROOM 6: Outdoor Mailbox Entrance -> Unfolding Letter Contact
 * SCROLL = PLAY (fully reversible):
 * 0.00..0.34: Rashi walks toward mailbox (flag down)
 * 0.34..0.52: Flag rotates up & letter peeks out
 * 0.48..0.84: Letter smoothly slides out and unfolds into Contact postcard
 * 0.84..1.00: Rashi waves warmly
 */
export function ContactSection({ soundEnabled }: ContactSectionProps) {
  const trackRef = useRef<HTMLElement>(null);
  const { progress, reducedMotion, isDesktop } = useScrollProgress(trackRef);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [messageText, setMessageText] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const animate = !reducedMotion && isDesktop;
  const p = animate ? progress : 1;

  const walkT = animate ? easeOutCubic(segment(p, 0, 0.36)) : 1;
  const flagUpT = animate ? easeOutCubic(segment(p, 0.32, 0.5)) : 1;
  const letterSlideT = animate ? easeOutCubic(segment(p, 0.42, 0.68)) : 1;
  const cardUnfoldT = animate ? easeOutCubic(segment(p, 0.48, 0.84)) : 1;

  const rashiPose = !animate ? 'wave' : p < 0.38 ? 'walk' : 'wave';

  const handleCopyEmail = async () => {
    playSoftClick(soundEnabled);
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handlePostcardSubmit = (e: FormEvent) => {
    e.preventDefault();
    playSoftChime(soundEnabled);
    const subject = encodeURIComponent(
      `Hello from ${senderName.trim() || 'a portfolio visitor'}!`,
    );
    const body = encodeURIComponent(
      messageText.trim() || 'Hi Rashi, I enjoyed exploring your sketchbook portfolio!',
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSentNotice(true);
    window.setTimeout(() => setSentNotice(false), 3200);
  };

  return (
    <section
      id="contact"
      ref={trackRef}
      className="relative md:h-[168vh] pt-14 md:pt-0 pb-10 px-5 sm:px-8 bg-gradient-to-b from-[#fcf8f0] via-[#fefcf7] to-[#f4f8fc]"
    >
      <div className="md:sticky md:top-16 md:min-h-[calc(100vh-4.5rem)] flex flex-col justify-center max-w-5xl mx-auto py-4">
        <div className="flex flex-col items-center text-center mb-4">
          <span className="font-hand text-[22px] text-[#c96f88] leading-none mb-1">
            leave me a note? ✦
          </span>
          <h2 className="font-hand text-[40px] sm:text-[50px] font-bold text-[#382e2e] leading-[1.06] [text-wrap:balance]">
            Let&apos;s build something together 💌
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left: Animated Rashi Walking up to Pastel-Blue Mailbox */}
          <div className="lg:col-span-5 flex flex-col items-center pt-6">
            <div className="relative w-full max-w-sm flex items-end justify-end pr-6 sm:pr-10 pb-2 pt-10 min-h-[210px]">
              {/* Soft sunlit meadow ground */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 inset-x-0 h-8 bg-[#e8f4ea] border-t-[1.5px] border-[#382e2e]/55 rounded-t-[100%]"
              />

              {/* Rashi approaches mailbox smoothly on scroll */}
              <div
                className="relative z-10 w-32 sm:w-36 mr-auto will-change-transform"
                style={
                  animate
                    ? {
                        transform: `translate3d(${lerp(-20, 42, walkT)}px, 0, 0)`,
                      }
                    : undefined
                }
              >
                <div
                  className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#fffdf8] border border-[#382e2e]/45 rounded-lg px-2.5 py-0.5 whitespace-nowrap shadow-xs transition-opacity duration-200"
                  style={animate ? { opacity: flagUpT } : undefined}
                >
                  <span className="font-hand text-[17px] text-[#382e2e] leading-none">
                    You&apos;ve got mail!
                  </span>
                </div>
                <RashiCharacter
                  pose={rashiPose}
                  className="w-full h-auto"
                  title="Rashi waving beside her mailbox"
                />
              </div>

              {/* Pastel-Blue Mailbox with Scroll-Driven Flag & Sliding Letter */}
              <div className="relative z-10 flex flex-col items-center mb-1 shrink-0">
                <div
                  className="w-14 h-10 bg-[#fffdf8] border-[1.5px] border-[#382e2e]/65 rounded-md absolute -top-8 left-1/2 -translate-x-1/2 flex items-center justify-center will-change-transform"
                  style={
                    animate
                      ? {
                          opacity: letterSlideT,
                          transform: `translate3d(0, ${lerp(18, -14, letterSlideT)}px, 0) rotate(${lerp(-4, 6, letterSlideT)}deg)`,
                        }
                      : { transform: 'translate3d(0, -14px, 0) rotate(6deg)' }
                  }
                >
                  <DoodleHeart className="w-4 h-4" color="#f3c8d4" />
                </div>

                <div className="relative w-24 h-15 bg-[#c8e0f1] border-[1.5px] border-[#382e2e]/70 rounded-t-3xl rounded-b-md flex items-center justify-center shadow-xs">
                  <span className="text-xs font-semibold text-[#382e2e]">mail</span>
                  {/* Flag rotates from horizontal down (90deg) up to vertical (0deg) */}
                  <div
                    className="absolute -right-2.5 bottom-5 w-1.5 h-8 bg-[#382e2e]/80 rounded-full origin-bottom will-change-transform"
                    style={{
                      transform: `rotate(${lerp(90, 0, flagUpT)}deg)`,
                    }}
                  >
                    <div className="absolute -top-0.5 -right-2 w-3.5 h-2.5 bg-[#e698ad] border border-[#382e2e]/65 rounded-sm" />
                  </div>
                </div>
                <div className="w-3.5 h-14 bg-[#d8ba9a] border-x-[1.5px] border-b-[1.5px] border-[#382e2e]/65" />
              </div>
            </div>
          </div>

          {/* Right: Unfolding Cream Letter Contact Card */}
          <div className="lg:col-span-7">
            <div
              style={
                animate
                  ? {
                      opacity: lerp(0.25, 1, cardUnfoldT),
                      transform: `translate3d(0, ${lerp(34, 0, cardUnfoldT)}px, 0) scale(${lerp(0.94, 1, cardUnfoldT)})`,
                    }
                  : undefined
              }
              className="relative bg-[#fffdf8] sketch-border sketch-shadow-lg p-6 sm:p-7 will-change-transform"
            >
              <span
                aria-hidden="true"
                className="washi-tape w-14 h-3.5 absolute -top-2 left-8 -rotate-2 rounded-[2px]"
              />
              <DoodleStar className="w-4 h-4 absolute top-5 right-5 anim-float" color="#f6e7b2" />

              <p className="text-[14.5px] text-[#5c4e4e] leading-relaxed mb-4 max-w-xl">
                Reach out anytime at{' '}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-semibold text-[#382e2e] underline decoration-[#f3c8d4] decoration-2 underline-offset-4 hover:text-[#c96f88] transition-colors"
                >
                  {PROFILE.email}
                </a>{' '}
                — or pick a stationery link below.
              </p>

              {/* Real Social & Resume Stationery Buttons */}
              <div className="flex flex-wrap gap-2.5 mb-5">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSoftClick(soundEnabled)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#f5eee2] hover:bg-[#e9dfd0] text-[#382e2e] text-sm font-semibold rounded-xl border border-[#382e2e]/28 shadow-[2px_2px_0_rgba(56,46,46,0.06)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSoftClick(soundEnabled)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#e8f3fb] hover:bg-[#d6e8f6] text-[#382e2e] text-sm font-semibold rounded-xl border border-[#382e2e]/28 shadow-[2px_2px_0_rgba(56,46,46,0.06)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  onClick={() => playSoftClick(soundEnabled)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#fbe9ee] hover:bg-[#f3c8d4] text-[#382e2e] text-sm font-semibold rounded-xl border border-[#382e2e]/28 shadow-[2px_2px_0_rgba(56,46,46,0.06)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#fffdf8] hover:bg-[#f5eee2] text-[#5c4e4e] text-sm font-medium rounded-xl border border-[#382e2e]/22 transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#4f8058]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
                </button>
                <a
                  href={PROFILE.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSoftClick(soundEnabled)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#fcf4d9] hover:bg-[#f6e7b2] text-[#382e2e] text-sm font-semibold rounded-xl border border-[#382e2e]/28 shadow-[2px_2px_0_rgba(56,46,46,0.06)] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>Resume</span>
                </a>
              </div>

              {/* Safe mailto Postcard Form */}
              <form
                onSubmit={handlePostcardSubmit}
                className="bg-[#fcf8f0] border border-[#382e2e]/15 rounded-xl p-4 space-y-2.5"
              >
                <p className="font-hand text-[21px] text-[#382e2e] leading-none">
                  Drop a quick postcard
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <label className="block">
                    <span className="sr-only">Your name</span>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3 py-2 text-sm bg-[#fffdf8] border border-[#382e2e]/25 rounded-lg text-[#382e2e] placeholder:text-[#857672] focus:border-[#6f60ab] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="sr-only">Your message</span>
                    <input
                      type="text"
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder="Say hello or share an idea…"
                      className="w-full px-3 py-2 text-sm bg-[#fffdf8] border border-[#382e2e]/25 rounded-lg text-[#382e2e] placeholder:text-[#857672] focus:border-[#6f60ab] focus:outline-none"
                    />
                  </label>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#f3c8d4] hover:bg-[#eeb8c7] text-[#382e2e] text-sm font-semibold rounded-xl border border-[#382e2e]/40 shadow-[2px_2px_0_rgba(56,46,46,0.06)] transition-all duration-150 hover:-translate-y-0.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send via Mail</span>
                  </button>
                  {sentNotice ? (
                    <span className="text-xs font-medium text-[#4f8058]">
                      Opening your email app…
                    </span>
                  ) : (
                    <span className="font-hand text-[19px] text-[#665858]">
                      Thanks for visiting my little corner of the internet ✦
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
