export default function GearDecoration() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      <svg
        className="gear-decoration absolute -top-8 -right-8 w-64 h-64 opacity-[0.03]"
        viewBox="0 0 100 100"
      >
        <defs>
          <radialGradient id="gearGrad1" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#d4b07d" />
            <stop offset="100%" stopColor="#8b6b45" />
          </radialGradient>
        </defs>
        <path
          d="M50 8 L54 0 L58 8 A42 42 0 0 1 92 42 L100 46 L92 50 A42 42 0 0 1 58 92 L54 100 L50 92 A42 42 0 0 1 8 58 L0 54 L8 50 A42 42 0 0 1 42 8 Z"
          fill="url(#gearGrad1)"
        />
        <circle cx="50" cy="50" r="18" fill="#121212" />
        <circle
          cx="50"
          cy="50"
          r="16"
          stroke="#8b6b45"
          strokeWidth="0.5"
          fill="none"
          opacity="0.3"
        />
        <circle
          cx="50"
          cy="50"
          r="10"
          stroke="#8b6b45"
          strokeWidth="0.3"
          fill="none"
          opacity="0.2"
        />
      </svg>

      <svg
        className="gear-decoration-reverse absolute -bottom-12 -left-12 w-72 h-72 opacity-[0.025]"
        viewBox="0 0 100 100"
      >
        <defs>
          <radialGradient id="gearGrad2" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#c4956a" />
            <stop offset="100%" stopColor="#6b5030" />
          </radialGradient>
        </defs>
        <path
          d="M50 5 L55 -2 L60 5 A45 45 0 0 1 95 40 L102 45 L95 50 A45 45 0 0 1 60 95 L55 102 L50 95 A45 45 0 0 1 5 60 L-2 55 L5 50 A45 45 0 0 1 40 5 Z"
          fill="url(#gearGrad2)"
        />
        <circle cx="50" cy="50" r="20" fill="#121212" />
        <circle
          cx="50"
          cy="50"
          r="18"
          stroke="#c4956a"
          strokeWidth="0.5"
          fill="none"
          opacity="0.25"
        />
        <circle
          cx="50"
          cy="50"
          r="12"
          stroke="#c4956a"
          strokeWidth="0.3"
          fill="none"
          opacity="0.15"
        />
      </svg>

      <svg
        className="gear-decoration absolute top-1/4 -left-6 w-24 h-24 opacity-[0.035]"
        viewBox="0 0 100 100"
      >
        <path
          d="M50 12 L53 4 L56 12 A38 38 0 0 1 88 44 L96 47 L88 50 A38 38 0 0 1 56 88 L53 96 L50 88 A38 38 0 0 1 12 56 L4 53 L12 50 A38 38 0 0 1 44 12 Z"
          fill="#c4956a"
        />
        <circle cx="50" cy="50" r="14" fill="#121212" />
      </svg>

      <svg
        className="gear-decoration-reverse absolute bottom-1/4 -right-4 w-20 h-20 opacity-[0.04]"
        viewBox="0 0 100 100"
      >
        <path
          d="M50 15 L53 6 L56 15 A35 35 0 0 1 85 44 L94 47 L85 50 A35 35 0 0 1 56 85 L53 94 L50 85 A35 35 0 0 1 15 56 L6 53 L15 50 A35 35 0 0 1 44 15 Z"
          fill="#d4b07d"
        />
        <circle cx="50" cy="50" r="12" fill="#121212" />
      </svg>

      <div className="absolute top-0 left-1/4 w-px h-24 bg-gradient-to-b from-copper-400/15 via-copper-400/5 to-transparent" />
      <div className="absolute top-0 left-2/3 w-px h-32 bg-gradient-to-b from-copper-400/10 via-copper-400/5 to-transparent" />
      <div className="absolute top-0 right-1/4 w-px h-20 bg-gradient-to-b from-copper-400/12 via-copper-400/5 to-transparent" />

      <div className="absolute bottom-0 left-1/3 w-px h-28 bg-gradient-to-t from-copper-400/15 via-copper-400/5 to-transparent" />
      <div className="absolute bottom-0 right-1/3 w-px h-24 bg-gradient-to-t from-copper-400/10 via-copper-400/5 to-transparent" />

      <div className="absolute top-1/2 left-0 w-16 h-px bg-gradient-to-r from-copper-400/15 via-copper-400/5 to-transparent" />
      <div className="absolute top-1/2 right-0 w-16 h-px bg-gradient-to-l from-copper-400/15 via-copper-400/5 to-transparent" />

      <div className="absolute top-10 left-10 w-1.5 h-1.5 rounded-full bg-copper-400/20" />
      <div className="absolute top-10 right-10 w-1.5 h-1.5 rounded-full bg-copper-400/20" />
      <div className="absolute bottom-10 left-10 w-1.5 h-1.5 rounded-full bg-copper-400/20" />
      <div className="absolute bottom-10 right-10 w-1.5 h-1.5 rounded-full bg-copper-400/20" />
    </div>
  );
}
