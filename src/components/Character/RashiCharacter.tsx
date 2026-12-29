export type RashiPose = 'typing' | 'noticed' | 'stretch' | 'walk' | 'wave' | 'portrait';

interface RashiCharacterProps {
  pose?: RashiPose;
  className?: string;
  facing?: 'right' | 'left';
  title?: string;
}

/**
 * Consistent cute illustrated character representing Rashi Tiwari:
 * dark espresso bob with bangs & tiny lavender clip, cozy pastel pink sweater
 * over cream collar, pleated charcoal-lavender skirt, cute cream sneakers.
 */
export function RashiCharacter({
  pose = 'wave',
  className = 'w-44 h-56',
  facing = 'right',
  title = 'Rashi illustrated character',
}: RashiCharacterProps) {
  const isWalking = pose === 'walk';
  const isTyping = pose === 'typing';
  const isStretch = pose === 'stretch';
  const isWaving = pose === 'wave' || pose === 'portrait' || pose === 'noticed';
  const isPortrait = pose === 'portrait';
  const isSeated = pose === 'typing' || pose === 'noticed';

  return (
    <svg
      viewBox={isPortrait ? '12 8 116 122' : '0 0 140 205'}
      fill="none"
      role="img"
      aria-label={title}
      className={className}
      style={{
        transform: facing === 'left' ? 'scaleX(-1)' : undefined,
        overflow: 'visible',
      }}
    >
      {/* Subtle ground shadow when standing/walking */}
      {!isPortrait && !isSeated && (
        <ellipse cx="70" cy="193" rx="28" ry="6.5" fill="rgba(59,47,47,0.12)" />
      )}

      {/* Legs & Shoes (hidden in tight portrait crop) */}
      {!isPortrait && (
        <g>
          {isSeated ? (
            /* Cute seated knees/legs behind/beside desk chair */
            <g>
              <rect x="49" y="138" width="16" height="40" rx="7" fill="#f7dfd0" stroke="#3b2f2f" strokeWidth="2.5" />
              <rect x="75" y="138" width="16" height="40" rx="7" fill="#f7dfd0" stroke="#3b2f2f" strokeWidth="2.5" />
              {/* Cozy socks */}
              <rect x="49" y="164" width="16" height="14" rx="4" fill="#fffdf9" stroke="#3b2f2f" strokeWidth="2.2" />
              <rect x="75" y="164" width="16" height="14" rx="4" fill="#fffdf9" stroke="#3b2f2f" strokeWidth="2.2" />
              {/* Sneakers */}
              <path
                d="M45 178c0-5 5-7 13-7s13 2 13 8c0 2.5-2 4-5 4H48c-2 0-3-1.5-3-5Z"
                fill="#c2e2f7"
                stroke="#3b2f2f"
                strokeWidth="2.3"
              />
              <path
                d="M71 178c0-5 5-7 13-7s13 2 13 8c0 2.5-2 4-5 4H74c-2 0-3-1.5-3-5Z"
                fill="#c2e2f7"
                stroke="#3b2f2f"
                strokeWidth="2.3"
              />
            </g>
          ) : (
            <g>
              {/* Left Leg */}
              <g className={isWalking ? 'anim-walk-a' : ''}>
                <rect x="53" y="142" width="14" height="39" rx="6" fill="#f7dfd0" stroke="#3b2f2f" strokeWidth="2.5" />
                <rect x="53" y="168" width="14" height="12" rx="3" fill="#fffdf9" stroke="#3b2f2f" strokeWidth="2.1" />
                <path
                  d="M49 182c0-4.5 4.5-6.5 11.5-6.5 7 0 11 2.2 11 7.5 0 2.2-1.8 3.5-4.5 3.5H52c-1.8 0-3-1.3-3-4.5Z"
                  fill="#c2e2f7"
                  stroke="#3b2f2f"
                  strokeWidth="2.3"
                />
                <path d="M51 183h19" stroke="#fffdf9" strokeWidth="1.8" strokeLinecap="round" />
              </g>
              {/* Right Leg */}
              <g className={isWalking ? 'anim-walk-b' : ''}>
                <rect x="74" y="142" width="14" height="39" rx="6" fill="#f7dfd0" stroke="#3b2f2f" strokeWidth="2.5" />
                <rect x="74" y="168" width="14" height="12" rx="3" fill="#fffdf9" stroke="#3b2f2f" strokeWidth="2.1" />
                <path
                  d="M70 182c0-4.5 4.5-6.5 11.5-6.5 7 0 11 2.2 11 7.5 0 2.2-1.8 3.5-4.5 3.5H73c-1.8 0-3-1.3-3-4.5Z"
                  fill="#c2e2f7"
                  stroke="#3b2f2f"
                  strokeWidth="2.3"
                />
                <path d="M72 183h19" stroke="#fffdf9" strokeWidth="1.8" strokeLinecap="round" />
              </g>
            </g>
          )}
        </g>
      )}

      {/* Upper body gently breathing */}
      <g className={isWalking ? '' : 'anim-breathe'}>
        {/* Back Hair Layer */}
        <path
          d="M34 62c-4 18-3 42 5 48 6 4 14 2 20 0h22c6 2 14 4 20 0 8-6 9-30 5-48-4-20-16-34-36-34s-32 14-36 34Z"
          fill="#4a3731"
          stroke="#3b2f2f"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />

        {/* Pleated Lavender-Charcoal Skirt */}
        {!isPortrait && (
          <g>
            <path
              d="M46 124h48l8 27c-18 6-46 6-64 0l8-27Z"
              fill="#c9bdf0"
              stroke="#3b2f2f"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M57 125l-4 27M70 125v28M83 125l4 27"
              stroke="#3b2f2f"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.65"
            />
          </g>
        )}

        {/* Back/Left Arm depending on pose */}
        {isStretch ? (
          <g>
            <path
              d="M46 95c-11-16-14-31-8-42"
              stroke="#3b2f2f"
              strokeWidth="17"
              strokeLinecap="round"
            />
            <path
              d="M46 95c-11-16-14-31-8-42"
              stroke="#f6c3d0"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <circle cx="38" cy="51" r="6.5" fill="#f7dfd0" stroke="#3b2f2f" strokeWidth="2.2" />
          </g>
        ) : isTyping ? (
          <g className="anim-type-left">
            <path
              d="M46 97c-8 10-7 20 7 23"
              stroke="#3b2f2f"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M46 97c-8 10-7 20 7 23"
              stroke="#f6c3d0"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <circle cx="55" cy="120" r="6" fill="#f7dfd0" stroke="#3b2f2f" strokeWidth="2.2" />
          </g>
        ) : (
          <g className={isWalking ? 'anim-walk-b' : ''}>
            <path
              d="M46 96c-8 14-9 26-4 35"
              stroke="#3b2f2f"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M46 96c-8 14-9 26-4 35"
              stroke="#f6c3d0"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <circle cx="42" cy="133" r="6" fill="#f7dfd0" stroke="#3b2f2f" strokeWidth="2.2" />
          </g>
        )}

        {/* Cozy Pastel Pink Oversized Sweater */}
        <path
          d="M45 92c2-7 11-10 25-10s23 3 25 10l5 32c-16 6-44 6-60 0l5-32Z"
          fill="#f6c3d0"
          stroke="#3b2f2f"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Sweater hem ribbing */}
        <path
          d="M43 118c15 5 39 5 54 0"
          stroke="#3b2f2f"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.45"
        />
        {/* Cute tiny heart embroidery on sweater */}
        <path
          d="M78 104c-1.8-2.2-5-.6-3.8 2 1 2 3.8 3.6 3.8 3.6s2.8-1.6 3.8-3.6c1.2-2.6-2-4.2-3.8-2Z"
          fill="#fffdf9"
          stroke="#3b2f2f"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        {/* Cream Peter-Pan Collar */}
        <path
          d="M55 83c4 8 11 10 15 5 4 5 11 3 15-5-5-3-10-4-15-4s-10 1-15 4Z"
          fill="#fffdf9"
          stroke="#3b2f2f"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />

        {/* Right / Front Arm */}
        {isStretch ? (
          <g>
            <path
              d="M94 95c11-16 14-31 8-42"
              stroke="#3b2f2f"
              strokeWidth="17"
              strokeLinecap="round"
            />
            <path
              d="M94 95c11-16 14-31 8-42"
              stroke="#f6c3d0"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <circle cx="102" cy="51" r="6.5" fill="#f7dfd0" stroke="#3b2f2f" strokeWidth="2.2" />
          </g>
        ) : isTyping ? (
          <g className="anim-type-right">
            <path
              d="M94 97c8 10 7 20-7 23"
              stroke="#3b2f2f"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M94 97c8 10 7 20-7 23"
              stroke="#f6c3d0"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <circle cx="85" cy="120" r="6" fill="#f7dfd0" stroke="#3b2f2f" strokeWidth="2.2" />
          </g>
        ) : isWaving ? (
          <g className="anim-wave">
            <path
              d="M94 95c11-4 18-13 20-26"
              stroke="#3b2f2f"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M94 95c11-4 18-13 20-26"
              stroke="#f6c3d0"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <circle cx="114" cy="67" r="6.5" fill="#f7dfd0" stroke="#3b2f2f" strokeWidth="2.2" />
          </g>
        ) : (
          <g className={isWalking ? 'anim-walk-a' : ''}>
            <path
              d="M94 96c8 14 9 26 4 35"
              stroke="#3b2f2f"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M94 96c8 14 9 26 4 35"
              stroke="#f6c3d0"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <circle cx="98" cy="133" r="6" fill="#f7dfd0" stroke="#3b2f2f" strokeWidth="2.2" />
          </g>
        )}

        {/* Neck */}
        <rect x="63" y="75" width="14" height="10" rx="4" fill="#f7dfd0" stroke="#3b2f2f" strokeWidth="2.2" />

        {/* Ears */}
        <circle cx="42" cy="60" r="5.5" fill="#f7dfd0" stroke="#3b2f2f" strokeWidth="2.2" />
        <circle cx="98" cy="60" r="5.5" fill="#f7dfd0" stroke="#3b2f2f" strokeWidth="2.2" />

        {/* Cute Round Face */}
        <ellipse cx="70" cy="59" rx="28" ry="25" fill="#fce7d9" stroke="#3b2f2f" strokeWidth="2.6" />

        {/* Blush Cheeks */}
        <ellipse cx="52" cy="65" rx="6" ry="3.4" fill="#f6a8ba" opacity="0.58" />
        <ellipse cx="88" cy="65" rx="6" ry="3.4" fill="#f6a8ba" opacity="0.58" />

        {/* Eyes (with gentle blinking) */}
        <g className="anim-blink">
          {pose === 'stretch' ? (
            /* Happy closed arcs when stretching */
            <>
              <path d="M54 58c2.2-3.2 6.8-3.2 9 0" stroke="#3b2f2f" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M77 58c2.2-3.2 6.8-3.2 9 0" stroke="#3b2f2f" strokeWidth="2.6" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="58.5" cy="58" rx="4.2" ry="5" fill="#3b2f2f" />
              <circle cx="57" cy="56" r="1.5" fill="#fffdf9" />
              <ellipse cx="81.5" cy="58" rx="4.2" ry="5" fill="#3b2f2f" />
              <circle cx="80" cy="56" r="1.5" fill="#fffdf9" />
            </>
          )}
        </g>

        {/* Soft Eyebrows */}
        <path
          d={pose === 'noticed' ? 'M54 48c3-2.5 7-2.5 9.5-.5' : 'M54 50c2.5-1.5 6-1.5 8.5 0'}
          stroke="#3b2f2f"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d={pose === 'noticed' ? 'M76.5 47.5c2.5-2 6.5-2 9.5.5' : 'M77.5 50c2.5-1.5 6-1.5 8.5 0'}
          stroke="#3b2f2f"
          strokeWidth="1.9"
          strokeLinecap="round"
        />

        {/* Cute Mouth */}
        {pose === 'noticed' ? (
          <circle cx="70" cy="68.5" r="2.8" fill="#d97c95" stroke="#3b2f2f" strokeWidth="1.6" />
        ) : (
          <path
            d="M65.5 67.5c2.4 3 6.6 3 9 0"
            stroke="#3b2f2f"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        )}

        {/* Front Hair Bangs & Side Framing */}
        <path
          d="M40 56c0-19 13-29 30-29s30 10 30 29c-5-8-10-12-16-14-3 5-8 8-14 8s-11-3-14-8c-6 2-11 6-16 14Z"
          fill="#4a3731"
          stroke="#3b2f2f"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Side wisps framing face */}
        <path
          d="M42 48c-2 10-2 22 2 30 3-6 4-14 4-24M98 48c2 10 2 22-2 30-3-6-4-14-4-24"
          fill="#4a3731"
          stroke="#3b2f2f"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Hair shine doodle */}
        <path d="M56 34c5-2.5 11-3 16-2" stroke="#7d645b" strokeWidth="2.4" strokeLinecap="round" opacity="0.65" />

        {/* Signature Cute Lavender Hair Clip */}
        <g transform="rotate(-14 87 40)">
          <rect x="82" y="37" width="12" height="5.5" rx="2.75" fill="#d7cdf5" stroke="#3b2f2f" strokeWidth="1.6" />
          <circle cx="85" cy="39.8" r="1.4" fill="#f9e8a8" />
        </g>

        {/* Tiny floating sparkle when noticed/stretching */}
        {(pose === 'noticed' || pose === 'stretch') && (
          <g className="anim-float">
            <path
              d="M110 30c.5 3.5 2 5 5.5 6.5-3.5 1.5-5 3-5.5 6.5-.5-3.5-2-5-5.5-6.5 3.5-1.5 5-3 5.5-6.5Z"
              fill="#f9e8a8"
              stroke="#3b2f2f"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </g>
        )}
      </g>
    </svg>
  );
}
