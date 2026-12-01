export function IntroLogo() {
  return (
    <div
      className="intro-logo"
      role="img"
      aria-label="GTA VI, logotipo con atardecer neón y palmeras"
    >
      <div className="intro-composition">
        <svg className="intro-gta" viewBox="0 0 430 285" aria-hidden="true">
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
        </svg>
        <svg className="intro-vi" viewBox="0 0 380 310" aria-hidden="true">
          <defs>
            <linearGradient id="vice-sunset" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="sunset-top" />
              <stop offset=".32" className="sunset-mid" />
              <stop offset=".63" className="sunset-pink" />
              <stop offset="1" className="sunset-bottom" />
            </linearGradient>
            <clipPath id="vi-letters">
              <path d="M15 16H87L148 219L209 16H280L183 294H112ZM291 16H365V294H291Z" />
            </clipPath>
            <g id="palm-tree">
              <path d="M-4 150Q8 76 0 0H6Q22 75 14 150Z M3 4Q-32-29-66-2Q-35-7-4 13Q-44 0-57 32Q-30 9 2 18Q-14 32-15 56Q-3 30 8 17Q35 28 47 53Q46 20 13 9Q44 0 66 14Q48-17 13 2Q35-27 56-21Q23-39 3 4Z" />
            </g>
          </defs>
          <path
            className="vi-outline"
            d="M3 6H95L148 180L201 6H290V0H377V306H280V48L191 306H104Z"
          />
          <g clipPath="url(#vi-letters)">
            <path fill="url(#vice-sunset)" d="M0 0H380V310H0Z" />
            <circle className="vi-sun" cx="190" cy="152" r="65" />
            <path className="vi-horizon" d="M0 200H380M0 214H380M0 233H380M0 257H380M0 285H380" />
            <g className="vi-palm">
              <use href="#palm-tree" transform="translate(57 136) rotate(-12) scale(.95)" />
              <use href="#palm-tree" transform="translate(334 104) rotate(10) scale(1.35)" />
              <use href="#palm-tree" transform="translate(222 177) rotate(18) scale(.67)" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
