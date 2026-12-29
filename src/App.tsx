/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Github, Linkedin, Mail, Volume2, VolumeX } from 'lucide-react';
import { RoomDivider } from './components/Doodle/Doodles';
import { Navbar } from './components/Navigation/Navbar';
import { CustomCursor } from './components/Transition/CustomCursor';
import { LoadingSplash } from './components/Transition/LoadingSplash';
import { PROFILE } from './data/portfolio';
import { AboutSection } from './sections/About/AboutSection';
import { AchievementsSection } from './sections/Achievements/AchievementsSection';
import { ContactSection } from './sections/Contact/ContactSection';
import { HeroSection } from './sections/Hero/HeroSection';
import { ProjectsSection } from './sections/Projects/ProjectsSection';
import { SkillsSection } from './sections/Skills/SkillsSection';
import { playSoftChime } from './utils/sound';

export default function App() {
  const [soundEnabled, setSoundEnabled] = useState(false);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      playSoftChime(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#fcf8f0] text-[#382e2e] relative">
      <LoadingSplash />
      <CustomCursor />
      <Navbar soundEnabled={soundEnabled} />

      <main>
        <HeroSection soundEnabled={soundEnabled} />
        <RoomDivider label="okay… time to meet me" />
        <AboutSection />
        <SkillsSection soundEnabled={soundEnabled} />
        <ProjectsSection soundEnabled={soundEnabled} />
        <AchievementsSection soundEnabled={soundEnabled} />
        <ContactSection soundEnabled={soundEnabled} />
      </main>

      <footer className="max-w-5xl mx-auto px-6 py-7 border-t border-dashed border-[#382e2e]/15 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-[13px] text-[#665858]">
          Thanks for visiting my little corner of the internet{' '}
          <span className="text-[#c96f88]" aria-hidden="true">✦</span>
        </p>
        <div className="flex items-center gap-4 text-[#665858]">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-[#382e2e] transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-[#382e2e] transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Email"
            className="hover:text-[#382e2e] transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </footer>

      <button
        type="button"
        onClick={toggleSound}
        aria-label={soundEnabled ? 'Mute subtle interaction sounds' : 'Enable subtle interaction sounds'}
        aria-pressed={soundEnabled}
        title={soundEnabled ? 'Mute sounds' : 'Enable soft sounds'}
        className="fixed bottom-4 right-4 z-30 inline-flex items-center justify-center w-9 h-9 bg-[#fffdf8] hover:bg-[#fcf4d9] text-[#382e2e] rounded-xl border border-[#382e2e]/30 shadow-[2px_2px_0_rgba(56,46,46,0.08)] transition-transform duration-150 hover:-translate-y-0.5"
      >
        {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-70" />}
      </button>
    </div>
  );
}
