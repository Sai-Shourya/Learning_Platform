// Generates crisp, colourful SVG course thumbnails as data URLs so thumbnails always render reliably offline and online.

const svgToDataUrl = (svg) => `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;

export const COURSE_THUMBNAILS = {
  react: svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#6C4CF1"/>
          <stop offset="100%" stop-color="#29B6D1"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#g1)"/>
      <circle cx="520" cy="70" r="90" fill="#ffffff" fill-opacity="0.1"/>
      <circle cx="110" cy="300" r="110" fill="#ffffff" fill-opacity="0.08"/>
      <g transform="translate(320,175)" fill="none" stroke="#ffffff" stroke-width="6">
        <ellipse rx="92" ry="34" transform="rotate(0)"/>
        <ellipse rx="92" ry="34" transform="rotate(60)"/>
        <ellipse rx="92" ry="34" transform="rotate(120)"/>
        <circle r="15" fill="#ffffff" stroke="none"/>
      </g>
      <rect x="36" y="32" width="126" height="30" rx="15" fill="#ffffff" fill-opacity="0.2"/>
      <text x="99" y="52" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="700">FRONTEND</text>
    </svg>
  `),
  python: svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0FAF9A"/>
          <stop offset="100%" stop-color="#29B6D1"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#g2)"/>
      <circle cx="540" cy="290" r="100" fill="#ffffff" fill-opacity="0.12"/>
      <rect x="190" y="95" width="260" height="170" rx="18" fill="#18243A" fill-opacity="0.88"/>
      <circle cx="218" cy="120" r="6" fill="#FF7A6B"/>
      <circle cx="238" cy="120" r="6" fill="#F5A623"/>
      <circle cx="258" cy="120" r="6" fill="#0FAF9A"/>
      <rect x="216" y="148" width="120" height="12" rx="6" fill="#8B5CF6"/>
      <rect x="234" y="174" width="170" height="12" rx="6" fill="#29B6D1"/>
      <rect x="234" y="200" width="140" height="12" rx="6" fill="#0FAF9A"/>
      <rect x="216" y="226" width="90" height="12" rx="6" fill="#F5A623"/>
      <rect x="36" y="32" width="110" height="30" rx="15" fill="#ffffff" fill-opacity="0.22"/>
      <text x="91" y="52" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="700">PYTHON 3</text>
    </svg>
  `),
  fullstack: svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="g3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#8B5CF6"/>
          <stop offset="100%" stop-color="#FF7A6B"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#g3)"/>
      <circle cx="100" cy="90" r="80" fill="#ffffff" fill-opacity="0.12"/>
      <rect x="160" y="95" width="320" height="48" rx="12" fill="#ffffff" fill-opacity="0.92"/>
      <rect x="160" y="156" width="320" height="48" rx="12" fill="#ffffff" fill-opacity="0.82"/>
      <rect x="160" y="217" width="320" height="48" rx="12" fill="#ffffff" fill-opacity="0.72"/>
      <circle cx="192" cy="119" r="10" fill="#6C4CF1"/>
      <circle cx="192" cy="180" r="10" fill="#0FAF9A"/>
      <circle cx="192" cy="241" r="10" fill="#FF7A6B"/>
      <rect x="218" y="113" width="160" height="12" rx="6" fill="#18243A" fill-opacity="0.8"/>
      <rect x="218" y="174" width="190" height="12" rx="6" fill="#18243A" fill-opacity="0.7"/>
      <rect x="218" y="235" width="130" height="12" rx="6" fill="#18243A" fill-opacity="0.6"/>
    </svg>
  `),
  postgres: svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="g4" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#29B6D1"/>
          <stop offset="100%" stop-color="#6C4CF1"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#g4)"/>
      <circle cx="520" cy="80" r="90" fill="#ffffff" fill-opacity="0.1"/>
      <ellipse cx="320" cy="120" rx="100" ry="28" fill="#ffffff" fill-opacity="0.92"/>
      <path d="M220 120 v60 c0 15 45 28 100 28 s100-13 100-28 v-60" fill="#ffffff" fill-opacity="0.75"/>
      <path d="M220 180 v60 c0 15 45 28 100 28 s100-13 100-28 v-60" fill="#ffffff" fill-opacity="0.58"/>
      <ellipse cx="320" cy="180" rx="100" ry="28" fill="none" stroke="#6C4CF1" stroke-opacity="0.3" stroke-width="3"/>
      <rect x="36" y="32" width="128" height="30" rx="15" fill="#ffffff" fill-opacity="0.22"/>
      <text x="100" y="52" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="700">SQL &amp; DATA</text>
    </svg>
  `),
  ml: svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="g5" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FF7A6B"/>
          <stop offset="100%" stop-color="#F5A623"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#g5)"/>
      <g stroke="#ffffff" stroke-opacity="0.55" stroke-width="4">
        <line x1="180" y1="120" x2="320" y2="100"/>
        <line x1="180" y1="120" x2="320" y2="180"/>
        <line x1="180" y1="240" x2="320" y2="180"/>
        <line x1="180" y1="240" x2="320" y2="260"/>
        <line x1="320" y1="100" x2="460" y2="140"/>
        <line x1="320" y1="180" x2="460" y2="140"/>
        <line x1="320" y1="180" x2="460" y2="220"/>
        <line x1="320" y1="260" x2="460" y2="220"/>
      </g>
      <circle cx="180" cy="120" r="20" fill="#ffffff"/>
      <circle cx="180" cy="240" r="20" fill="#ffffff"/>
      <circle cx="320" cy="100" r="20" fill="#ffffff"/>
      <circle cx="320" cy="180" r="24" fill="#18243A"/>
      <circle cx="320" cy="260" r="20" fill="#ffffff"/>
      <circle cx="460" cy="140" r="22" fill="#ffffff"/>
      <circle cx="460" cy="220" r="22" fill="#ffffff"/>
    </svg>
  `),
  dsa: svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="g6" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#6C4CF1"/>
          <stop offset="100%" stop-color="#0FAF9A"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#g6)"/>
      <g stroke="#ffffff" stroke-opacity="0.7" stroke-width="4">
        <line x1="320" y1="90" x2="210" y2="175"/>
        <line x1="320" y1="90" x2="430" y2="175"/>
        <line x1="210" y1="175" x2="155" y2="260"/>
        <line x1="210" y1="175" x2="265" y2="260"/>
        <line x1="430" y1="175" x2="375" y2="260"/>
        <line x1="430" y1="175" x2="485" y2="260"/>
      </g>
      <circle cx="320" cy="90" r="24" fill="#ffffff"/>
      <circle cx="210" cy="175" r="22" fill="#FFF6E5"/>
      <circle cx="430" cy="175" r="22" fill="#E5F8F4"/>
      <circle cx="155" cy="260" r="18" fill="#ffffff"/>
      <circle cx="265" cy="260" r="18" fill="#ffffff"/>
      <circle cx="375" cy="260" r="18" fill="#ffffff"/>
      <circle cx="485" cy="260" r="18" fill="#ffffff"/>
    </svg>
  `),
  uiux: svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="g7" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F5A623"/>
          <stop offset="100%" stop-color="#6C4CF1"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#g7)"/>
      <rect x="145" y="75" width="350" height="210" rx="20" fill="#ffffff" fill-opacity="0.94"/>
      <rect x="175" y="108" width="110" height="144" rx="12" fill="#F0EBFF"/>
      <rect x="305" y="108" width="160" height="64" rx="12" fill="#E5F8F4"/>
      <rect x="305" y="188" width="74" height="64" rx="12" fill="#FFF0ED"/>
      <rect x="391" y="188" width="74" height="64" rx="12" fill="#E8F8FC"/>
    </svg>
  `),
  analytics: svgToDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="g8" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#18243A"/>
          <stop offset="100%" stop-color="#6C4CF1"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#g8)"/>
      <rect x="170" y="190" width="48" height="90" rx="10" fill="#29B6D1"/>
      <rect x="242" y="140" width="48" height="140" rx="10" fill="#0FAF9A"/>
      <rect x="314" y="165" width="48" height="115" rx="10" fill="#F5A623"/>
      <rect x="386" y="95" width="48" height="185" rx="10" fill="#FF7A6B"/>
    </svg>
  `),
};

export const THUMBNAIL_PRESETS = [
  { id: 'react', label: 'Purple & Sky', url: COURSE_THUMBNAILS.react },
  { id: 'python', label: 'Teal Code', url: COURSE_THUMBNAILS.python },
  { id: 'fullstack', label: 'Violet & Coral', url: COURSE_THUMBNAILS.fullstack },
  { id: 'postgres', label: 'Database Blue', url: COURSE_THUMBNAILS.postgres },
  { id: 'ml', label: 'Amber Neural', url: COURSE_THUMBNAILS.ml },
  { id: 'dsa', label: 'Algorithm Tree', url: COURSE_THUMBNAILS.dsa },
  { id: 'uiux', label: 'Design Cards', url: COURSE_THUMBNAILS.uiux },
  { id: 'analytics', label: 'Dark Charts', url: COURSE_THUMBNAILS.analytics },
];
