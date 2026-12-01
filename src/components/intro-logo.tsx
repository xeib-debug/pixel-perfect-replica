export function IntroLogo() {
  return (
    <div
      className="intro-logo"
      role="img"
      aria-label="GTA VI, logotipo con atardecer neón y palmeras"
    >
      <div className="intro-composition">
        <svg className="intro-gta" viewBox="0 0 430 285" aria-hidden="true">
          <defs>
            <linearGradient id="gta-satin" x1=".15" y1="0" x2=".8" y2="1">
              <stop offset="0" className="satin-shadow" />
              <stop offset=".24" className="satin-highlight" />
              <stop offset=".48" className="satin-body" />
              <stop offset=".52" className="satin-highlight" />
              <stop offset="1" className="satin-shadow" />
            </linearGradient>
            <filter id="gta-bevel" x="-20%" y="-20%" width="140%" height="155%">
              <feDropShadow dx="0" dy="12" stdDeviation="8" className="logo-depth" />
              <feMorphology in="SourceAlpha" operator="erode" radius="1" result="eroded" />
              <feOffset in="eroded" dx="0" dy="2" result="offset" />
              <feComposite in="SourceAlpha" in2="offset" operator="out" result="bevel" />
              <feFlood className="logo-bevel-light" />
              <feComposite in2="bevel" operator="in" result="highlight" />
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
                <feMergeNode in="highlight" />
              </feMerge>
            </filter>
          </defs>
          <g filter="url(#gta-bevel)">
            <text
              x="215"
              y="101"
              fontSize="109"
              textAnchor="middle"
              textLength="310"
              lengthAdjust="spacingAndGlyphs"
            >
              grand
            </text>
            <text
              x="215"
              y="188"
              fontSize="109"
              textAnchor="middle"
              textLength="280"
              lengthAdjust="spacingAndGlyphs"
            >
              theft
            </text>
            <text
              x="215"
              y="275"
              fontSize="109"
              textAnchor="middle"
              textLength="285"
              lengthAdjust="spacingAndGlyphs"
            >
              auto
            </text>
          </g>
        </svg>
        <svg className="intro-vi" viewBox="0 0 380 310" aria-hidden="true">
          <defs>
            <linearGradient id="vice-sunset" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="sunset-top" />
              <stop offset=".32" className="sunset-mid" />
              <stop offset=".63" className="sunset-pink" />
              <stop offset="1" className="sunset-bottom" />
            </linearGradient>
            <linearGradient id="vi-edge" x1="0" y1="0" x2="1" y2="1">
              <stop className="sunset-top" />
              <stop offset=".48" className="sunset-pink" />
              <stop offset="1" className="sunset-bottom" />
            </linearGradient>
            <linearGradient id="vi-sweep" x1="0" y1="0" x2="1" y2="0">
              <stop className="sweep-clear" />
              <stop offset=".42" className="sweep-clear" />
              <stop offset=".5" className="sweep-light" />
              <stop offset=".58" className="sweep-clear" />
              <stop offset="1" className="sweep-clear" />
            </linearGradient>
            <radialGradient id="sun-halo">
              <stop className="sunset-bottom" stopOpacity=".65" />
              <stop offset="1" className="sunset-pink" stopOpacity="0" />
            </radialGradient>
            <clipPath id="vi-letters">
              <path d="M15 16H87L148 219L209 16H280L183 294H112ZM291 16H365V294H291Z" />
            </clipPath>
            <g id="palm-tree">
              <path d="M-4 160Q8 78 0 0H5Q19 79 12 160Z" />
              <path d="M3 6Q-26-28-67-4L-53-7L-56-1L-45-5L-47 2L-34-2L-34 5L-23 3L-20 10L-9 8Z M3 9Q-36-5-59 34L-49 24L-46 28L-38 16L-35 21L-26 11L-22 17L-13 11L-8 16Z M5 10Q-17 25-17 64L-12 46L-8 49L-7 34L-3 37L-1 26L4 28L10 14Z M7 7Q20-32 57-24L45-22L46-17L35-18L37-12L25-11L26-5L17-2L17 4Z M7 8Q41-16 70 17L58 10L57 15L47 6L44 12L34 5L31 12L21 8L17 15Z M7 11Q40 12 49 57L41 42L36 45L33 31L29 35L23 23L19 28L13 17Z" />
              <path className="palm-rim" d="M4 14Q15 82 8 155" />
            </g>
          </defs>
          <path
            className="vi-outline"
            d="M3 6H95L148 180L201 6H290V0H377V306H280V48L191 306H104Z"
          />
          <g clipPath="url(#vi-letters)">
            <path fill="url(#vice-sunset)" d="M0 0H380V310H0Z" />
            <circle fill="url(#sun-halo)" cx="164" cy="195" r="114" />
            <circle className="vi-sun" cx="164" cy="192" r="43" />
            <path
              className="vi-clouds"
              d="M0 104Q60 84 130 102T380 93M-10 127Q75 111 185 129T395 113M0 154Q63 144 138 154T380 146"
            />
            <path className="vi-water" d="M0 223Q110 216 190 225T380 218V310H0Z" />
            <path
              className="vi-horizon"
              d="M0 228H380M25 236H145M190 239H360M0 248H75M109 250H268M287 253H380M15 266H135M169 272H350M0 293H380"
            />
            <g className="vi-distant-palms">
              <use href="#palm-tree" transform="translate(99 184) scale(.43)" />
              <use href="#palm-tree" transform="translate(270 169) scale(.52)" />
            </g>
            <g className="vi-palm">
              <use href="#palm-tree" transform="translate(57 136) rotate(-12) scale(.95)" />
              <use href="#palm-tree" transform="translate(334 104) rotate(10) scale(1.35)" />
              <use href="#palm-tree" transform="translate(222 177) rotate(18) scale(.67)" />
            </g>
            <g className="vi-light-sweep">
              <path fill="url(#vi-sweep)" d="M-180-200H180V600H-180Z" transform="rotate(-25)" />
            </g>
          </g>
          <path
            className="vi-rim"
            d="M15 16H87L148 219L209 16H280L183 294H112ZM291 16H365V294H291Z"
          />
        </svg>
      </div>
    </div>
  );
}
