export function DoodleStar({
  className = 'w-5 h-5',
  color = '#f6e7b2',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 3.5c.8 6.4 3.4 9.5 11.5 12.5-8.1 3-10.7 6.1-11.5 12.5-.8-6.4-3.4-9.5-11.5-12.5 8.1-3 10.7-6.1 11.5-12.5Z"
        fill={color}
        stroke="#382e2e"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleHeart({
  className = 'w-5 h-5',
  color = '#f3c8d4',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 26.5C11 22.8 5.5 18.2 5.5 12.4c0-3.5 2.6-5.9 5.6-5.9 2.2 0 3.9 1.2 4.9 3 1-1.8 2.7-3 4.9-3 3 0 5.6 2.4 5.6 5.9 0 5.8-5.5 10.4-10.5 14.1Z"
        fill={color}
        stroke="#382e2e"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoodleFlower({
  className = 'w-6 h-6',
  petal = '#f3c8d4',
  center = '#f6e7b2',
}: {
  className?: string;
  petal?: string;
  center?: string;
}) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="9" r="4.3" fill={petal} stroke="#382e2e" strokeWidth="1.2" />
      <circle cx="22.5" cy="14" r="4.3" fill={petal} stroke="#382e2e" strokeWidth="1.2" />
      <circle cx="20" cy="21.5" r="4.3" fill={petal} stroke="#382e2e" strokeWidth="1.2" />
      <circle cx="12" cy="21.5" r="4.3" fill={petal} stroke="#382e2e" strokeWidth="1.2" />
      <circle cx="9.5" cy="14" r="4.3" fill={petal} stroke="#382e2e" strokeWidth="1.2" />
      <circle cx="16" cy="16" r="4" fill={center} stroke="#382e2e" strokeWidth="1.2" />
    </svg>
  );
}

export function DoodleArrow({
  className = 'w-10 h-6',
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 56 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 18c12-10 28-11 44-4"
        stroke="#665858"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />
      <path
        d="M41 8l8 6-9 4"
        stroke="#665858"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PushPin({
  color = '#c96f88',
  className = 'w-6 h-6',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <ellipse cx="15" cy="22" rx="4.2" ry="1.8" fill="rgba(56,46,46,0.14)" />
      <line x1="14" y1="15" x2="14" y2="21.5" stroke="#382e2e" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="14" cy="10.5" r="5.6" fill={color} stroke="#382e2e" strokeWidth="1.4" />
      <circle cx="12" cy="8.6" r="1.4" fill="rgba(255,255,255,0.75)" />
    </svg>
  );
}

export function RoomDivider({
  label,
}: {
  label: string;
}) {
  return (
    <div className="max-w-5xl mx-auto px-6 py-2 flex items-center justify-center gap-3" aria-hidden="true">
      <span className="h-px w-12 sm:w-24 bg-[#382e2e]/14" />
      <span className="font-hand text-[20px] text-[#756666] whitespace-nowrap">
        {label} ✦
      </span>
      <DoodleArrow className="w-8 h-4 opacity-55 rotate-90 shrink-0 hidden sm:block" />
      <span className="h-px w-12 sm:w-24 bg-[#382e2e]/14" />
    </div>
  );
}
