export default function AnimatedShapes({ variant = 'blue' }) {
  const gradientId = variant === 'pink' ? 'gradPink' : 'gradBlue'
  return (
    <svg className="w-full h-full" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="gradBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient id="gradPink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <g className="floaty">
        <circle cx="80" cy="120" r="40" fill={`url(#${gradientId})`} opacity="0.3" />
      </g>
      <g className="floaty" style={{ animationDelay: '0.5s' }}>
        <rect x="200" y="40" width="60" height="60" rx="12" fill={`url(#${gradientId})`} opacity="0.25" />
      </g>
      <g className="floaty" style={{ animationDelay: '1s' }}>
        <path d="M300 220 C 320 180, 360 180, 360 220 C 360 260, 320 260, 300 220 Z" fill={`url(#${gradientId})`} opacity="0.2" />
      </g>
    </svg>
  )
}


