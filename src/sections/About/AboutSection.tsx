import { MapPin } from 'lucide-react';
import { RashiCharacter } from '../../components/Character/RashiCharacter';
import { DoodleFlower, DoodleStar } from '../../components/Doodle/Doodles';
import { RoomReveal } from '../../components/Room/RoomReveal';
import { ABOUT_NOTES, EXPERIENCE, PROFILE } from '../../data/portfolio';

export function AboutSection() {
  return (
    <section id="about" className="relative py-12 sm:py-16 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <RoomReveal>
          <div className="flex flex-col items-center text-center mb-8">
            <span className="font-hand text-[22px] text-[#6f60ab] mb-1">
              inside my study notebook ✦
            </span>
            <h2 className="text-3xl sm:text-[42px] font-bold tracking-tight text-[#382e2e] leading-tight [text-wrap:balance]">
              A little about me
            </h2>
          </div>

          {/* Open Twin-Page Study Notebook */}
          <div className="relative bg-[#e3ccb0] p-2.5 sm:p-3.5 sketch-border sketch-shadow-lg">
            <div className="relative grid grid-cols-1 md:grid-cols-12 bg-[#fffdf8] rounded-[14px] border border-[#382e2e]/20 overflow-hidden">
              {/* Spiral binding on desktop */}
              <div
                aria-hidden="true"
                className="hidden md:flex flex-col justify-evenly items-center absolute inset-y-4 left-[58.333%] -translate-x-1/2 z-20 pointer-events-none"
              >
                {Array.from({ length: 7 }).map((_, idx) => (
                  <div key={idx} className="flex items-center gap-0.5">
                    <span className="w-2 h-2 rounded-full bg-[#e5dccf] border border-[#382e2e]/45" />
                    <span className="w-3.5 h-1 rounded-full bg-[#b4a9a0] border border-[#382e2e]/40 -mx-1" />
                    <span className="w-2 h-2 rounded-full bg-[#e5dccf] border border-[#382e2e]/45" />
                  </div>
                ))}
              </div>

              {/* Left Page: Natural Intro, Trait Stickers, Compact Experience Notes */}
              <div className="md:col-span-7 p-6 sm:p-8 notebook-lines bg-[#fffdf8] border-b md:border-b-0 md:border-r border-dashed border-[#382e2e]/20 flex flex-col justify-between gap-5">
                <div>
                  <p className="font-hand text-[28px] text-[#c96f88] leading-none mb-2">
                    Hello there,
                  </p>
                  <p className="text-[16px] text-[#382e2e] leading-relaxed max-w-[54ch]">
                    {PROFILE.aboutText}
                  </p>
                </div>

                {/* Small Handwritten Stickers */}
                <div className="flex flex-wrap items-center gap-2">
                  {ABOUT_NOTES.map((note) => (
                    <span
                      key={note.text}
                      style={{ backgroundColor: note.bg }}
                      className={`font-hand text-[21px] leading-none text-[#382e2e] px-3 py-1 rounded-md border border-[#382e2e]/15 shadow-[1px_2px_0_rgba(56,46,46,0.05)] transition-transform duration-150 hover:scale-105 ${note.rotate}`}
                    >
                      {note.text}
                    </span>
                  ))}
                </div>

                {/* Compact Experience Notes directly written inside notebook */}
                <div className="pt-4 border-t border-dashed border-[#382e2e]/18 space-y-3">
                  <p className="font-hand text-[22px] text-[#6f60ab] leading-none">
                    Experience so far
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {EXPERIENCE.map((exp) => (
                      <div key={exp.id} className="space-y-0.5">
                        <h3 className="text-[14px] font-bold text-[#382e2e] leading-snug">
                          {exp.role}
                        </h3>
                        <p className="text-[13px] font-medium text-[#c96f88]">
                          {exp.company}
                        </p>
                        <p className="text-[12.5px] text-[#5c4e4e] leading-snug">
                          {exp.summary}
                        </p>
                        <p className="text-[11.5px] font-medium text-[#7b6c6c] pt-0.5">
                          {exp.tags.join(' · ')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Page: Cute Taped Portrait, Education & Location */}
              <div className="md:col-span-5 p-6 sm:p-8 md:pl-10 bg-[#fcf7ed] flex flex-col items-center justify-center text-center relative">
                <div className="relative mb-4 group">
                  <div className="w-36 h-36 sm:w-40 sm:h-40 bg-[#fbe9ee] border-[1.5px] border-[#382e2e]/60 rounded-2xl -rotate-2 flex items-end justify-center overflow-hidden p-1.5 shadow-[3px_4px_0_rgba(56,46,46,0.07)] transition-transform duration-200 group-hover:rotate-0">
                    <RashiCharacter
                      pose="portrait"
                      className="w-32 h-32 sm:w-36 sm:h-36"
                      title="Illustrated portrait of Rashi Tiwari waving"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="washi-tape-blue w-12 h-3.5 absolute -top-2 left-1/2 -translate-x-1/2 -rotate-3 rounded-[2px]"
                  />
                  <DoodleStar className="w-5 h-5 absolute -bottom-2 -right-2 anim-float" color="#f6e7b2" />
                  <DoodleFlower className="w-5 h-5 absolute -top-1 -left-2" petal="#dad2f0" center="#f6e7b2" />
                </div>

                <h3 className="text-xl font-bold text-[#382e2e] tracking-tight">
                  {PROFILE.fullName}
                </h3>
                <p className="text-[13.5px] font-medium text-[#5c4e4e] mt-1">
                  {PROFILE.degree}
                </p>
                <p className="text-[13.5px] font-medium text-[#6f60ab] mt-0.5">
                  {PROFILE.college}
                </p>
                <p className="text-[12px] font-medium text-[#7b6c6c] mt-0.5">
                  {PROFILE.educationPeriod}
                </p>
                <p className="inline-flex items-center gap-1 text-[12.5px] text-[#665858] mt-3">
                  <MapPin className="w-3.5 h-3.5 text-[#c96f88]" />
                  <span>{PROFILE.location}</span>
                </p>
              </div>
            </div>
          </div>
        </RoomReveal>
      </div>
    </section>
  );
}
