import { useEffect, useRef, useState } from 'react';
import { Award, Medal, Sparkles, X } from 'lucide-react';
import {
  clamp01,
  easeOutCubic,
  lerp,
  segment,
  useScrollProgress,
} from '../../animations/scrollAnimations';
import { RashiCharacter } from '../../components/Character/RashiCharacter';
import { DoodleFlower, DoodleStar, PushPin } from '../../components/Doodle/Doodles';
import {
  ACHIEVEMENTS,
  LEARNING_BOOKS,
  PROFILE,
  type LearningItem,
} from '../../data/portfolio';
import { playSoftClick } from '../../utils/sound';

interface AchievementsSectionProps {
  soundEnabled: boolean;
}

function TrophyIllustration({
  label,
  style,
}: {
  label: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className="flex flex-col items-center group will-change-transform"
      style={style}
    >
      <svg
        viewBox="0 0 88 94"
        className="w-20 h-22 sm:w-24 sm:h-26 transition-transform duration-200 group-hover:-translate-y-1.5"
        fill="none"
        role="img"
        aria-label={label}
      >
        <path
          d="M18 18l1.2 3.8 3.8 1.2-3.8 1.2L18 28l-1.2-3.8L13 23l3.8-1.2L18 18Z"
          fill="#f6e7b2"
          stroke="#382e2e"
          strokeWidth="1"
          className="anim-float"
        />
        <path d="M26 24h-8c0 12 4 18 11 19" stroke="#382e2e" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M62 24h8c0 12-4 18-11 19" stroke="#382e2e" strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M25 18h38v21c0 12-8.5 21-19 21s-19-9-19-21V18Z"
          fill="#f6e7b2"
          stroke="#382e2e"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Subtle gleam stripe */}
        <path
          d="M33 24v13"
          stroke="#fffdf8"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.82"
        />
        <path
          d="M44 27l2.4 5.2 5.7.6-4.2 4 1.1 5.6-5-2.8-5 2.8 1.1-5.6-4.2-4 5.7-.6L44 27Z"
          fill="#fffdf8"
          stroke="#382e2e"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <rect x="40" y="60" width="8" height="14" fill="#efd27b" stroke="#382e2e" strokeWidth="1.7" />
        <path d="M27 74h34l3 14H24l3-14Z" fill="#d8ba9a" stroke="#382e2e" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="32" y="79" width="24" height="4.5" rx="1.2" fill="#fffdf8" stroke="#382e2e" strokeWidth="1.1" />
      </svg>
    </div>
  );
}

function MedalIllustration({ style }: { style?: React.CSSProperties }) {
  return (
    <div className="group will-change-transform" style={style}>
      <svg
        viewBox="0 0 46 58"
        className="w-10 h-12 sm:w-11 sm:h-14 -mb-1 transition-transform duration-200 group-hover:rotate-6"
        fill="none"
        aria-hidden="true"
      >
        <path d="M15 4h7l4 20h-7L15 4Z" fill="#f3c8d4" stroke="#382e2e" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M31 4h-7l-4 20h7L31 4Z" fill="#dad2f0" stroke="#382e2e" strokeWidth="1.4" strokeLinejoin="round" />
        <circle cx="23" cy="37" r="13" fill="#f6e7b2" stroke="#382e2e" strokeWidth="1.6" />
        <circle cx="23" cy="37" r="8.5" fill="#fffdf8" stroke="#382e2e" strokeWidth="1.1" />
        <path d="M23 32l1.6 3.5 3.8.4-2.8 2.6.8 3.7-3.4-1.9-3.4 1.9.8-3.7-2.8-2.6 3.8-.4L23 32Z" fill="#f6e7b2" stroke="#382e2e" strokeWidth="0.9" />
      </svg>
    </div>
  );
}

/**
 * ROOM 5A (Trophy Shelf) + ROOM 5B (Currently Learning Bookshelf)
 * Two connected reversible scroll-driven scenes (SCROLL = PLAY).
 */
export function AchievementsSection({ soundEnabled }: AchievementsSectionProps) {
  const trophyRef = useRef<HTMLDivElement>(null);
  const booksRef = useRef<HTMLDivElement>(null);

  const trophyScroll = useScrollProgress(trophyRef);
  const booksScroll = useScrollProgress(booksRef);

  const [manualBookId, setManualBookId] = useState<string | null>(null);
  const [modalBook, setModalBook] = useState<LearningItem | null>(null);

  useEffect(() => {
    if (!modalBook) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalBook(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalBook]);

  /* -------- Scene A: Trophy Shelf Math (fully reversible) -------- */
  const animT = !trophyScroll.reducedMotion && trophyScroll.isDesktop;
  const tp = animT ? trophyScroll.progress : 1;

  const t1 = easeOutCubic(segment(tp, 0.04, 0.28));
  const t2 = easeOutCubic(segment(tp, 0.22, 0.46));
  const medalT = easeOutCubic(segment(tp, 0.36, 0.56));
  const certT = easeOutCubic(segment(tp, 0.48, 0.66));
  const rashiTrophyX = animT ? lerp(-6, 82, segment(tp, 0, 0.96)) : 0;
  const rashiTrophyPose = tp < 0.22 || tp > 0.8 ? 'walk' : 'noticed';
  const shelfLift = animT ? lerp(18, 0, easeOutCubic(segment(tp, 0, 0.22))) : 0;

  /* -------- Scene B: Study Bookshelf Math (fully reversible) -------- */
  const animB = !booksScroll.reducedMotion && booksScroll.isDesktop;
  const bp = animB ? booksScroll.progress : 1;

  // Which book is currently highlighted by scroll?
  const scrollBookIdx = Math.min(
    LEARNING_BOOKS.length - 1,
    Math.max(0, Math.floor(clamp01(segment(bp, 0.14, 0.86)) * LEARNING_BOOKS.length)),
  );
  const activeBookId = manualBookId ?? LEARNING_BOOKS[scrollBookIdx].id;
  const activeBook =
    LEARNING_BOOKS.find((b) => b.id === activeBookId) ?? LEARNING_BOOKS[0];

  const rashiBookX = animB ? lerp(2, 86, segment(bp, 0.02, 0.98)) : 0;
  const rashiBookPose = bp > 0.78 || bp < 0.18 ? 'walk' : 'wave';
  const shelfScale = animB ? lerp(0.93, 1, easeOutCubic(segment(bp, 0, 0.24))) : 1;

  const handleBookClick = (book: LearningItem) => {
    playSoftClick(soundEnabled);
    setManualBookId(book.id);
    setModalBook(book);
  };

  return (
    <section id="achievements" className="relative">
      {/* ==================== SCENE A: TROPHY SHELF ==================== */}
      <div
        ref={trophyRef}
        className="relative md:h-[175vh] py-12 md:py-0 px-5 sm:px-8"
      >
        <div className="md:sticky md:top-16 md:h-[calc(100vh-4.5rem)] flex flex-col justify-center max-w-5xl mx-auto overflow-hidden">
          <div className="flex flex-col items-center text-center mb-5">
            <span className="font-hand text-[22px] text-[#b0882e] leading-none mb-1">
              something I&apos;m proud of ✦
            </span>
            <h2 className="text-3xl sm:text-[38px] font-bold tracking-tight text-[#382e2e] leading-tight">
              {PROFILE.achievementHeadline}
            </h2>
          </div>

          <div
            className="relative bg-[#fbf4e7] sketch-border sketch-shadow-lg p-6 sm:p-8 will-change-transform"
            style={
              animT
                ? { transform: `translate3d(0, ${shelfLift}px, 0)` }
                : undefined
            }
          >
            {/* Physical Wooden Trophy Shelf */}
            <div className="relative pt-4 pb-2">
              <div className="flex items-end justify-center gap-6 sm:gap-12 px-2 min-h-[126px]">
                <TrophyIllustration
                  label="First hackathon winner trophy"
                  style={
                    animT
                      ? {
                          opacity: t1,
                          transform: `translate3d(0, ${lerp(-36, 0, t1)}px, 0) scale(${lerp(0.86, 1, t1)})`,
                        }
                      : undefined
                  }
                />
                <MedalIllustration
                  style={
                    animT
                      ? {
                          opacity: medalT,
                          transform: `translate3d(0, ${lerp(-42, 0, medalT)}px, 0) rotate(${lerp(-14, 0, medalT)}deg)`,
                        }
                      : undefined
                  }
                />
                <TrophyIllustration
                  label="Second hackathon winner trophy"
                  style={
                    animT
                      ? {
                          opacity: t2,
                          transform: `translate3d(0, ${lerp(-36, 0, t2)}px, 0) scale(${lerp(0.86, 1, t2)})`,
                        }
                      : undefined
                  }
                />
                {/* Pinned Mini Certificate Note */}
                <div
                  style={
                    animT
                      ? {
                          opacity: certT,
                          transform: `translate3d(0, ${lerp(18, 0, certT)}px, 0) rotate(${lerp(10, 3, certT)}deg)`,
                        }
                      : undefined
                  }
                  className="hidden sm:flex relative w-24 h-26 bg-[#fcf4d9] border border-[#382e2e]/45 rounded-md rotate-3 p-2.5 flex-col items-center justify-center text-center shadow-xs mb-0.5 transition-transform hover:-translate-y-1 will-change-transform"
                >
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <PushPin color="#c96f88" className="w-5 h-5" />
                  </div>
                  <DoodleFlower className="w-5 h-5 mb-1" petal="#f3c8d4" center="#f6e7b2" />
                  <span className="font-hand text-[17px] font-bold text-[#382e2e] leading-tight">
                    Two-time hackathon winner ✦
                  </span>
                </div>
              </div>
              <div className="h-3.5 bg-[#d8ba9a] border-[1.5px] border-[#382e2e]/65 rounded-sm shadow-[0_4px_0_rgba(56,46,46,0.06)]" />
              <div className="flex justify-between px-8">
                <div className="w-3.5 h-3 bg-[#b38f6d] border-x-[1.4px] border-b-[1.4px] border-[#382e2e]/65 rounded-b-sm" />
                <div className="w-3.5 h-3 bg-[#b38f6d] border-x-[1.4px] border-b-[1.4px] border-[#382e2e]/65 rounded-b-sm" />
              </div>
            </div>

            {/* Sequential Real Resume Achievements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-6">
              {ACHIEVEMENTS.map((ach, idx) => {
                const start = 0.25 + idx * 0.14;
                const aT = animT ? easeOutCubic(segment(tp, start, start + 0.18)) : 1;
                return (
                  <div
                    key={ach.id}
                    style={
                      animT
                        ? {
                            opacity: aT,
                            transform: `translate3d(0, ${lerp(14, 0, aT)}px, 0)`,
                          }
                        : undefined
                    }
                    className="flex items-start gap-3 p-3.5 bg-[#fffdf8] border border-[#382e2e]/18 rounded-xl shadow-[2px_3px_0_rgba(56,46,46,0.05)] transition-transform duration-150 hover:-translate-y-0.5 will-change-transform"
                  >
                    <span className="mt-0.5 shrink-0 text-[#b0882e]">
                      {ach.kind === 'winner' ? (
                        <Award className="w-4 h-4" />
                      ) : ach.kind === 'runner-up' ? (
                        <Medal className="w-4 h-4 text-[#6f60ab]" />
                      ) : (
                        <Sparkles className="w-4 h-4 text-[#4b7ea6]" />
                      )}
                    </span>
                    <div className="text-[13.5px] leading-snug">
                      <p className="font-bold text-[#382e2e]">{ach.title}</p>
                      <p className="text-[#665858]">{ach.venue}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Rashi walking along below shelf toward Bookshelf */}
            {animT && (
              <div
                className="hidden md:block absolute -bottom-2 w-16 z-20 pointer-events-none will-change-transform"
                style={{ left: `${rashiTrophyX}%` }}
              >
                <RashiCharacter pose={rashiTrophyPose} className="w-full h-auto" />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ==================== SCENE B: CURRENTLY LEARNING BOOKSHELF ==================== */}
      <div
        ref={booksRef}
        className="relative md:h-[175vh] py-12 md:py-0 px-5 sm:px-8"
      >
        <div className="md:sticky md:top-16 md:h-[calc(100vh-4.5rem)] flex flex-col justify-center max-w-5xl mx-auto overflow-hidden">
          <div className="flex flex-col items-center text-center mb-5">
            <span className="font-hand text-[22px] text-[#6f60ab] leading-none mb-1">
              still learning… ✦
            </span>
            <h2 className="text-3xl sm:text-[38px] font-bold tracking-tight text-[#382e2e] leading-tight">
              On my study shelf
            </h2>
            <p className="text-[14px] text-[#665858] mt-1">
              Scroll through each book — or click one for a quick study note.
            </p>
          </div>

          <div
            className="relative bg-[#f5eee2] sketch-border sketch-shadow-lg p-6 sm:p-8 will-change-transform"
            style={
              animB
                ? { transform: `scale(${shelfScale})` }
                : undefined
            }
          >
            {/* Standing Books sliding in sequentially on scroll */}
            <div className="pt-2">
              <div className="flex items-end justify-center gap-3.5 sm:gap-5 px-2 min-h-[218px]">
                {LEARNING_BOOKS.map((book, idx) => {
                  const enterStart = idx * 0.1;
                  const bEnter = animB
                    ? easeOutCubic(segment(bp, enterStart, enterStart + 0.22))
                    : 1;
                  const isActive = book.id === activeBookId;
                  const baseTilt = [-4, 3, -2, 4][idx % 4];
                  const tilt = animB ? lerp(baseTilt * 2.2, isActive ? -1.5 : 0, bEnter) : 0;

                  return (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => handleBookClick(book)}
                      style={{
                        backgroundColor: book.spineColor,
                        opacity: animB ? bEnter : 1,
                        transform: animB
                          ? `translate3d(0, ${lerp(28, isActive ? -14 : 0, bEnter)}px, 0) rotate(${tilt}deg)`
                          : undefined,
                      }}
                      aria-pressed={isActive}
                      title={`Open study note for ${book.title}`}
                      className={`relative w-16 sm:w-[78px] ${book.heightClass} border-[1.5px] border-[#382e2e]/65 rounded-t-lg rounded-b-sm flex items-center justify-center transition-shadow duration-200 hover:shadow-[4px_7px_0_rgba(56,46,46,0.14)] will-change-transform ${
                        isActive
                          ? 'shadow-[4px_7px_0_rgba(56,46,46,0.14)]'
                          : 'shadow-[2px_3px_0_rgba(56,46,46,0.08)]'
                      }`}
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-3 h-4 bg-[#e093a8] border border-[#382e2e]/65 rounded-t-sm"
                        />
                      )}
                      <span
                        className="text-[13px] font-bold tracking-wide text-[#382e2e] whitespace-nowrap"
                        style={{
                          writingMode: 'vertical-rl',
                          transform: 'rotate(180deg)',
                        }}
                      >
                        {book.spineLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="h-3.5 bg-[#d8ba9a] border-[1.5px] border-[#382e2e]/65 rounded-sm shadow-[0_4px_0_rgba(56,46,46,0.06)]" />
              <div className="flex justify-between px-8">
                <div className="w-3.5 h-3 bg-[#b38f6d] border-x-[1.4px] border-b-[1.4px] border-[#382e2e]/65 rounded-b-sm" />
                <div className="w-3.5 h-3 bg-[#b38f6d] border-x-[1.4px] border-b-[1.4px] border-[#382e2e]/65 rounded-b-sm" />
              </div>
            </div>

            {/* Active Book Note Card updating live as you scroll */}
            <div
              key={activeBook.id}
              className="mt-6 max-w-xl mx-auto bg-[#fffdf8] border border-[#382e2e]/20 rounded-xl p-4 sm:p-5 shadow-[2px_3px_0_rgba(56,46,46,0.06)] anim-pop"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <h3 className="text-[16px] font-bold text-[#382e2e]">
                  {activeBook.title}
                </h3>
                <span className="text-xs font-medium text-[#6f60ab] whitespace-nowrap">
                  {activeBook.bookmarkLabel}
                </span>
              </div>
              <p className="text-[13.5px] text-[#5c4e4e] leading-relaxed mb-3">
                {activeBook.focusNote}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {activeBook.topics.map((topic) => (
                  <span
                    key={topic}
                    className="px-2.5 py-0.5 text-[11.5px] font-medium text-[#382e2e] bg-[#fcf4d9]/75 border border-[#382e2e]/14 rounded-full"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* Rashi walking outside toward mailbox */}
            {animB && (
              <div
                className="hidden md:block absolute -bottom-2 w-16 z-20 pointer-events-none will-change-transform"
                style={{ left: `${rashiBookX}%` }}
              >
                <RashiCharacter pose={rashiBookPose} className="w-full h-auto" />
                {bp > 0.8 && (
                  <DoodleStar className="w-4 h-4 absolute -top-3 -right-2" color="#f6e7b2" />
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tiny Notebook Detail Popup when clicking a book */}
      {modalBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-modal-title"
          onClick={() => setModalBook(null)}
          className="fixed inset-0 z-50 bg-[#382e2e]/35 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm bg-[#fffdf8] border-[1.5px] border-[#382e2e]/40 rounded-2xl shadow-[0_18px_40px_rgba(56,46,46,0.16)] p-6 anim-pop"
          >
            <button
              type="button"
              onClick={() => setModalBook(null)}
              aria-label="Close study note"
              className="absolute top-3.5 right-3.5 w-8 h-8 inline-flex items-center justify-center bg-[#f5eee2] hover:bg-[#fbe9ee] text-[#382e2e] rounded-lg border border-[#382e2e]/20"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="font-hand text-[20px] text-[#6f60ab] leading-none block mb-1">
              {modalBook.bookmarkLabel} ✦
            </span>
            <h3 id="book-modal-title" className="text-xl font-bold text-[#382e2e] mb-2">
              {modalBook.title}
            </h3>
            <p className="text-[14px] text-[#5c4e4e] leading-relaxed mb-4">
              {modalBook.focusNote}
            </p>
            <p className="text-xs font-bold text-[#382e2e] mb-2">
              Currently exploring:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {modalBook.topics.map((topic) => (
                <span
                  key={topic}
                  className="px-2.5 py-1 text-xs font-medium text-[#382e2e] bg-[#f5eee2] border border-[#382e2e]/15 rounded-full"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
