import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useActiveSection } from '../../animations/scrollAnimations';
import { NAV_LINKS, PROFILE } from '../../data/portfolio';
import { playSoftClick } from '../../utils/sound';

interface NavbarProps {
  soundEnabled: boolean;
}

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'contact'];

export function Navbar({ soundEnabled }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    playSoftClick(soundEnabled);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-200 ${
        scrolled ? 'py-2 px-4' : 'py-3 px-4 sm:px-6'
      }`}
    >
      <div
        className={`max-w-5xl mx-auto flex items-center justify-between gap-8 px-5 py-2 transition-all duration-200 rounded-2xl ${
          scrolled
            ? 'bg-[#fffdf8]/95 backdrop-blur-sm border border-[#382e2e]/25 shadow-[0_6px_18px_rgba(56,46,46,0.07),2px_2px_0_rgba(56,46,46,0.06)]'
            : 'bg-[#fffdf8]/88 backdrop-blur-[3px] border border-[#382e2e]/18 shadow-[0_2px_10px_rgba(56,46,46,0.04)]'
        }`}
      >
        {/* Zone 1: Subtle handwritten wordmark */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="font-hand text-[28px] font-bold leading-none text-[#382e2e] hover:text-[#c96f88] transition-colors whitespace-nowrap shrink-0"
        >
          {PROFILE.firstName}
        </a>

        {/* Zone 2: Clean modern sans-serif nav links with active section underline & tiny star */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = `#${activeSection}` === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                aria-current={isActive ? 'page' : undefined}
                className={`relative group inline-flex items-center gap-1 text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 py-1 ${
                  isActive ? 'text-[#382e2e] font-semibold' : 'text-[#5c4e4e] hover:text-[#382e2e]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`text-[10px] text-[#c96f88] transition-opacity -ml-0.5 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                >
                  ✦
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#f3c8d4] rounded-full origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 refined primary action + mobile button */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact"
            onClick={handleLinkClick}
            className="hidden md:inline-flex items-center justify-center px-4 py-1.5 text-[13.5px] font-semibold text-[#382e2e] bg-[#f6e7b2] hover:bg-[#f2dc96] border border-[#382e2e]/50 rounded-xl shadow-[2px_2px_0_rgba(56,46,46,0.08)] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0"
          >
            Say Hi
          </a>
          <button
            type="button"
            onClick={() => {
              playSoftClick(soundEnabled);
              setMenuOpen((prev) => !prev);
            }}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 bg-[#f5eee2] text-[#382e2e] border border-[#382e2e]/40 rounded-xl"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden mt-2 max-w-5xl mx-auto bg-[#fffdf8] border border-[#382e2e]/30 rounded-2xl shadow-[0_8px_24px_rgba(56,46,46,0.1)] p-3 flex flex-col gap-1 anim-pop"
        >
          {NAV_LINKS.map((link) => {
            const isActive = `#${activeSection}` === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className={`text-[15px] font-medium px-3 py-2.5 rounded-xl transition-colors ${
                  isActive
                    ? 'bg-[#fbe9ee] text-[#382e2e] font-semibold'
                    : 'text-[#382e2e] hover:bg-[#fbe9ee]/60'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
