import type { ArticleIllustrationKey } from '../types/frolic';

/** Crisp circular rainbow-arc + sparkle navbar emblem adapting to active Flag Mood */
export function DaisyPrismLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="18.5" fill="#FFFDF9" stroke="#1E2620" strokeOpacity="0.14" strokeWidth="1.5" />
      {/* Layered mini rainbow arcs */}
      <path d="M7.5 25 A12.5 12.5 0 0 1 32.5 25" stroke="var(--flag-1)" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M10 25 A10 10 0 0 1 30 25" stroke="var(--flag-2)" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M12.5 25 A7.5 7.5 0 0 1 27.5 25" stroke="var(--flag-3)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M15 25 A5 5 0 0 1 25 25" stroke="var(--flag-5)" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M17.3 25 A2.7 2.7 0 0 1 22.7 25" stroke="var(--flag-6)" strokeWidth="2.2" strokeLinecap="round" />
      {/* Crisp 4-point sparkle nestled below arc */}
      <path
        d="M20 23.2 L21.1 26.1 L24 27.2 L21.1 28.3 L20 31.2 L18.9 28.3 L16 27.2 L18.9 26.1 Z"
        fill="#1E2620"
      />
      {/* Tiny corner prism sparkle */}
      <path
        d="M30.5 9.5 L31.2 11.3 L33 12 L31.2 12.7 L30.5 14.5 L29.8 12.7 L28 12 L29.8 11.3 Z"
        fill="var(--flag-6)"
      />
    </svg>
  );
}

/** Playful thin rainbow squiggle SVG section divider */
export function WavyDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-5 sm:h-6"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="rainbowWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--flag-1)" stopOpacity="0.65" />
            <stop offset="20%" stopColor="var(--flag-2)" stopOpacity="0.7" />
            <stop offset="40%" stopColor="var(--flag-3)" stopOpacity="0.7" />
            <stop offset="60%" stopColor="var(--flag-4)" stopOpacity="0.7" />
            <stop offset="80%" stopColor="var(--flag-5)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="var(--flag-6)" stopOpacity="0.65" />
          </linearGradient>
        </defs>
        <path
          d="M0 16C75 4 150 28 225 16C300 4 375 28 450 16C525 4 600 28 675 16C750 4 825 28 900 16C975 4 1050 28 1125 16C1162.5 10 1181.25 13 1200 16"
          stroke="url(#rainbowWaveStroke)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/** Delicate rounded wavy rainbow underline beneath hero italic accent */
export function HeroRainbowUnderline() {
  return (
    <svg
      viewBox="0 0 220 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-3 -mt-1 block"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="heroUnderlineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--flag-1)" />
          <stop offset="22%" stopColor="var(--flag-2)" />
          <stop offset="44%" stopColor="var(--flag-3)" />
          <stop offset="66%" stopColor="var(--flag-4)" />
          <stop offset="84%" stopColor="var(--flag-5)" />
          <stop offset="100%" stopColor="var(--flag-6)" />
        </linearGradient>
      </defs>
      <path
        d="M3 9 C 38 2, 74 13, 110 7 C 146 1, 182 12, 217 6"
        stroke="url(#heroUnderlineGrad)"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Rainbow-arched Cubbon Park picnic scene with bunting & Tabebuia-pink petals */
export function HeroPicnicScene() {
  return (
    <div
      className="relative w-full h-full min-h-[310px] sm:min-h-[370px] rounded-[28px] overflow-hidden border-[1.5px] border-[#1E2620]/10 bg-[#FFFDF9] shadow-[0_14px_34px_-16px_rgba(30,38,32,0.14)]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 540 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Warm sunlit paper sky */}
        <rect width="540" height="440" fill="#FCF9F3" />

        {/* Soft multi-band arched SVG rainbow curving behind sun & clouds */}
        <g opacity="0.62">
          <path d="M-26 270 A 296 244 0 0 1 566 270" stroke="var(--flag-1)" strokeWidth="14" fill="none" />
          <path d="M-12 270 A 282 230 0 0 1 552 270" stroke="var(--flag-2)" strokeWidth="14" fill="none" />
          <path d="M2 270 A 268 216 0 0 1 538 270" stroke="var(--flag-3)" strokeWidth="14" fill="none" />
          <path d="M16 270 A 254 202 0 0 1 524 270" stroke="var(--flag-4)" strokeWidth="14" fill="none" />
          <path d="M30 270 A 240 188 0 0 1 510 270" stroke="var(--flag-5)" strokeWidth="14" fill="none" />
          <path d="M44 270 A 226 174 0 0 1 496 270" stroke="var(--flag-6)" strokeWidth="14" fill="none" />
        </g>

        {/* Sun */}
        <circle cx="430" cy="84" r="64" fill="var(--flag-3)" fillOpacity="0.45" />
        <circle cx="430" cy="84" r="40" fill="var(--flag-3)" />
        <g stroke="#6E5010" strokeWidth="1.5" strokeLinecap="round" opacity="0.45">
          <line x1="430" y1="24" x2="430" y2="32" />
          <line x1="430" y1="136" x2="430" y2="144" />
          <line x1="370" y1="84" x2="378" y2="84" />
          <line x1="482" y1="84" x2="490" y2="84" />
          <line x1="388" y1="42" x2="394" y2="48" />
          <line x1="466" y1="120" x2="472" y2="126" />
          <line x1="472" y1="42" x2="466" y2="48" />
          <line x1="394" y1="120" x2="388" y2="126" />
        </g>

        {/* Soft clouds */}
        <path
          d="M44 106C44 94 55 85 68 87C74 74 91 69 104 76C113 71 127 76 131 87C142 88 150 96 150 106C150 115 142 121 132 121H60C50 121 44 115 44 106Z"
          fill="#FFFFFF"
          stroke="#1E2620"
          strokeOpacity="0.12"
          strokeWidth="1.5"
        />
        <path
          d="M236 68C236 60 243 54 252 55C257 47 270 45 278 51C286 49 296 55 297 64C304 65 309 70 309 76C309 82 304 86 297 86H247C240 86 236 81 236 68Z"
          fill="#FFFFFF"
          stroke="#1E2620"
          strokeOpacity="0.1"
          strokeWidth="1.4"
        />

        {/* Rolling meadow hills */}
        <path
          d="M0 228C110 184 220 190 335 222C425 248 490 234 540 212V440H0V228Z"
          fill="#E7F2EA"
        />
        <path
          d="M0 266C130 234 265 240 385 272C455 291 505 284 540 272V440H0V266Z"
          fill="var(--flag-4)"
          fillOpacity="0.4"
        />

        {/* Rainbow bunting pennant banner */}
        <path
          d="M-8 144Q270 194 548 132"
          stroke="#1E2620"
          strokeOpacity="0.28"
          strokeWidth="1.5"
          fill="none"
        />
        <polygon points="44,154 72,159 56,184" fill="var(--flag-1)" />
        <polygon points="104,163 132,167 116,192" fill="var(--flag-2)" />
        <polygon points="164,169 192,172 177,197" fill="var(--flag-3)" />
        <polygon points="224,173 252,174 238,199" fill="var(--flag-4)" />
        <polygon points="284,172 312,171 298,196" fill="var(--flag-5)" />
        <polygon points="344,168 372,165 359,190" fill="var(--flag-6)" />
        <polygon points="402,161 430,156 419,181" fill="var(--flag-1)" />
        <polygon points="460,150 488,144 478,169" fill="var(--flag-2)" />

        {/* Picnic Blanket shifted up so foreground meadow stays spacious */}
        <g transform="translate(0 -32)">
          <path
            d="M116 300L376 266L458 358L182 400L116 300Z"
            fill="#FFFFFF"
            stroke="#1E2620"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Woven pastel rainbow stripes on picnic blanket */}
          <path d="M148 296L214 395" stroke="var(--flag-1)" strokeWidth="16" strokeOpacity="0.45" />
          <path d="M222 286L294 383" stroke="var(--flag-3)" strokeWidth="16" strokeOpacity="0.52" />
          <path d="M298 276L374 371" stroke="var(--flag-5)" strokeWidth="16" strokeOpacity="0.45" />
          <path d="M146 346L412 308" stroke="var(--flag-6)" strokeWidth="14" strokeOpacity="0.35" />
          <path
            d="M116 300L376 266L458 358L182 400L116 300Z"
            fill="none"
            stroke="#1E2620"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Open Sketchbook on blanket */}
          <g transform="translate(188 286) rotate(-7)">
            <rect x="0" y="0" width="52" height="64" rx="5" fill="#FFFDF9" stroke="#1E2620" strokeWidth="1.6" />
            <rect x="52" y="0" width="52" height="64" rx="5" fill="#FCF9F3" stroke="#1E2620" strokeWidth="1.6" />
            <path d="M12 36 A14 14 0 0 1 40 36" stroke="var(--flag-1)" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M16 36 A10 10 0 0 1 36 36" stroke="var(--flag-3)" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M20 36 A6 6 0 0 1 32 36" stroke="var(--flag-5)" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            <line x1="64" y1="18" x2="92" y2="18" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="64" y1="28" x2="88" y2="28" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="64" y1="38" x2="94" y2="38" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="78" cy="50" r="5" fill="var(--flag-1)" />
          </g>

          {/* Two steaming ceramic chai / filter kaapi mugs */}
          <g transform="translate(322 288)">
            <path d="M14 -4C11 -11 17 -15 14 -22" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            <path d="M24 -6C21 -13 27 -17 24 -24" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            <rect x="2" y="4" width="34" height="34" rx="8" fill="var(--flag-1)" stroke="#1E2620" strokeWidth="1.6" />
            <path d="M36 12H42C45.5 12 48 14.5 48 18V22C48 25.5 45.5 28 42 28H36" stroke="#1E2620" strokeWidth="1.6" fill="none" />
            <ellipse cx="19" cy="6" rx="15" ry="4" fill="#6E5010" fillOpacity="0.7" />
          </g>

          <g transform="translate(274 334)">
            <rect x="2" y="4" width="30" height="30" rx="8" fill="var(--flag-5)" stroke="#1E2620" strokeWidth="1.6" />
            <path d="M32 11H37C40 11 42 13 42 16V19C42 22 40 24 37 24H32" stroke="#1E2620" strokeWidth="1.6" fill="none" />
            <ellipse cx="17" cy="6" rx="13" ry="3.5" fill="#6E5010" fillOpacity="0.65" />
          </g>

          {/* Plate of snacks */}
          <g transform="translate(366 324)">
            <ellipse cx="26" cy="20" rx="26" ry="12" fill="#FFFDF9" stroke="#1E2620" strokeWidth="1.5" />
            <circle cx="16" cy="17" r="7" fill="var(--flag-2)" stroke="#1E2620" strokeWidth="1.3" />
            <circle cx="31" cy="15" r="7" fill="var(--flag-6)" stroke="#1E2620" strokeWidth="1.3" />
            <circle cx="24" cy="23" r="6" fill="var(--flag-4)" stroke="#1E2620" strokeWidth="1.3" />
          </g>
        </g>

        {/* Scattered BLR Tabebuia-pink petals drifting softly */}
        <g fill="#F4A8C0" opacity="0.88">
          <ellipse cx="152" cy="128" rx="6.5" ry="3.5" transform="rotate(-28 152 128)" />
          <ellipse cx="212" cy="212" rx="5.5" ry="3" transform="rotate(24 212 212)" />
          <ellipse cx="384" cy="196" rx="6" ry="3.2" transform="rotate(-16 384 196)" />
          <ellipse cx="486" cy="224" rx="7" ry="3.6" transform="rotate(32 486 224)" />
          <ellipse cx="122" cy="348" rx="6" ry="3" transform="rotate(15 122 348)" />
          <ellipse cx="328" cy="396" rx="6.5" ry="3.4" transform="rotate(-22 328 396)" />
          <ellipse cx="496" cy="356" rx="5.5" ry="3" transform="rotate(40 496 356)" />
        </g>

        {/* Meadow wildflowers in foreground */}
        <g>
          <path d="M74 366C72 342 80 326 78 308" stroke="#254D32" strokeWidth="2" strokeLinecap="round" />
          <circle cx="78" cy="300" r="10" fill="var(--flag-1)" />
          <circle cx="78" cy="300" r="4" fill="#FDF3D7" />

          <path d="M102 374C106 352 102 338 110 324" stroke="#254D32" strokeWidth="2" strokeLinecap="round" />
          <circle cx="112" cy="316" r="8" fill="var(--flag-3)" />
          <circle cx="112" cy="316" r="3" fill="#1E2620" />

          <path d="M466 368C462 342 470 324 464 302" stroke="#254D32" strokeWidth="2" strokeLinecap="round" />
          <circle cx="464" cy="294" r="11" fill="var(--flag-6)" />
          <circle cx="464" cy="294" r="4.5" fill="#FFFDF9" />

          <path d="M440 378C436 358 442 344 436 330" stroke="#254D32" strokeWidth="2" strokeLinecap="round" />
          <circle cx="436" cy="322" r="8" fill="var(--flag-5)" />
          <circle cx="436" cy="322" r="3" fill="#FDF3D7" />
        </g>
      </svg>

      {/* Tactile corner zine stamp tucked cleanly in meadow foreground */}
      <div className="absolute bottom-3.5 left-4 bg-[#FFFDF9]/95 backdrop-blur-sm border-[1.5px] border-[#1E2620]/12 rounded-full px-3.5 py-1.5 shadow-sm">
        <p className="font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D]">
          BENGALURU · SUNDAY MEADOW EDITION
        </p>
      </div>
    </div>
  );
}

export function ZineArtwork({
  variant,
  className = 'h-44',
}: {
  variant: ArticleIllustrationKey;
  className?: string;
}) {
  if (variant === 'meadow-sun') {
    return (
      <div className={`w-full overflow-hidden bg-[#FCE8EA] relative ${className}`} aria-hidden="true">
        <svg viewBox="0 0 420 200" fill="none" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="420" height="200" fill="#FCE8EA" />
          {/* Soft pastel rainbow arc */}
          <path d="M36 170 A174 134 0 0 1 384 170" stroke="#F07C8E" strokeOpacity="0.45" strokeWidth="10" />
          <path d="M46 170 A164 124 0 0 1 374 170" stroke="#F5D76E" strokeOpacity="0.55" strokeWidth="10" />
          <path d="M56 170 A154 114 0 0 1 364 170" stroke="#7EC89B" strokeOpacity="0.5" strokeWidth="10" />
          <path d="M66 170 A144 104 0 0 1 354 170" stroke="#7EB5E8" strokeOpacity="0.5" strokeWidth="10" />
          <circle cx="320" cy="68" r="46" fill="#FDF3D7" />
          <circle cx="320" cy="68" r="28" fill="#F5D76E" />
          <path d="M0 144C90 116 185 124 278 146C340 160 385 154 420 138V200H0V144Z" fill="#E7F2EA" />
          <path d="M0 170C110 150 210 158 320 178C365 186 398 182 420 174V200H0V170Z" fill="#7EC89B" fillOpacity="0.55" />
          <g transform="translate(88 94)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#7D2E3B" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="5" fill="#F07C8E" />
            <line x1="0" y1="14" x2="0" y2="54" stroke="#254D32" strokeWidth="2" />
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'quiet-teacup') {
    return (
      <div className={`w-full overflow-hidden bg-[#EAEFFD] relative ${className}`} aria-hidden="true">
        <svg viewBox="0 0 420 200" fill="none" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="420" height="200" fill="#EAEFFD" />
          <circle cx="96" cy="100" r="76" fill="#FFFFFF" fillOpacity="0.6" />
          <rect x="44" y="148" width="332" height="12" rx="6" fill="#2D3E75" fillOpacity="0.16" />
          {/* House keys & cozy lamp silhouette */}
          <g transform="translate(76 92)">
            <rect x="0" y="12" width="56" height="44" rx="5" fill="#FFFDF9" stroke="#2D3E75" strokeWidth="1.7" />
            <rect x="56" y="12" width="56" height="44" rx="5" fill="#FCF9F3" stroke="#2D3E75" strokeWidth="1.7" />
            <line x1="12" y1="26" x2="44" y2="26" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="12" y1="36" x2="40" y2="36" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="68" y1="26" x2="100" y2="26" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="68" y1="36" x2="94" y2="36" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" />
          </g>
          <g transform="translate(244 82)">
            <path d="M24 0C20 -10 28 -16 24 -26" stroke="#2D3E75" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
            <path d="M40 2C36 -8 44 -14 40 -24" stroke="#2D3E75" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
            <path d="M8 18H62V44C62 58 50 66 35 66C20 66 8 58 8 44V18Z" fill="#FDF3D7" stroke="#2D3E75" strokeWidth="1.8" />
            <path d="M62 24H72C77 24 80 28 80 33C80 38 77 42 72 42H62" stroke="#2D3E75" strokeWidth="1.8" />
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'paper-kites') {
    return (
      <div className={`w-full overflow-hidden bg-[#FDF3D7] relative ${className}`} aria-hidden="true">
        <svg viewBox="0 0 420 200" fill="none" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="420" height="200" fill="#FDF3D7" />
          <path d="M90 198C125 148 156 122 184 90" stroke="#6E5010" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M240 198C268 156 292 126 312 78" stroke="#6E5010" strokeWidth="1.5" strokeDasharray="4 4" />
          <g transform="translate(184 68) rotate(-14)">
            <polygon points="0,-34 26,0 0,34 -26,0" fill="#F07C8E" stroke="#1E2620" strokeWidth="1.6" />
            <line x1="0" y1="-34" x2="0" y2="34" stroke="#1E2620" strokeWidth="1.2" opacity="0.5" />
            <line x1="-26" y1="0" x2="26" y2="0" stroke="#1E2620" strokeWidth="1.2" opacity="0.5" />
          </g>
          <g transform="translate(314 66) rotate(12)">
            <polygon points="0,-28 22,0 0,28 -22,0" fill="#B595E0" stroke="#1E2620" strokeWidth="1.6" />
            <line x1="0" y1="-28" x2="0" y2="28" stroke="#1E2620" strokeWidth="1.2" opacity="0.5" />
            <line x1="-22" y1="0" x2="22" y2="0" stroke="#1E2620" strokeWidth="1.2" opacity="0.5" />
          </g>
          <circle cx="88" cy="64" r="7" fill="#7EB5E8" />
          <circle cx="122" cy="42" r="4.5" fill="#7EC89B" />
          <circle cx="252" cy="116" r="6" fill="#F6B26B" />
        </svg>
      </div>
    );
  }

  if (variant === 'rainy-window') {
    return (
      <div className={`w-full overflow-hidden bg-[#FDF3D7] relative ${className}`} aria-hidden="true">
        <svg viewBox="0 0 420 200" fill="none" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="420" height="200" fill="#EAEFFD" />
          {/* Window frame with soft 4 PM drizzle & Tabebuia pink petals */}
          <rect x="64" y="22" width="160" height="148" rx="16" fill="#FFFDF9" stroke="#2D3E75" strokeWidth="1.8" />
          <line x1="144" y1="22" x2="144" y2="170" stroke="#2D3E75" strokeOpacity="0.25" strokeWidth="1.5" />
          <line x1="64" y1="96" x2="224" y2="96" stroke="#2D3E75" strokeOpacity="0.25" strokeWidth="1.5" />
          {/* Soft diagonal rain streaks */}
          <g stroke="#7EB5E8" strokeWidth="2" strokeLinecap="round" opacity="0.8">
            <line x1="88" y1="44" x2="82" y2="62" />
            <line x1="118" y1="54" x2="112" y2="72" />
            <line x1="176" y1="40" x2="170" y2="58" />
            <line x1="196" y1="112" x2="190" y2="130" />
            <line x1="102" y1="118" x2="96" y2="136" />
          </g>
          {/* Pink Tabebuia petals */}
          <ellipse cx="164" cy="126" rx="7" ry="4" fill="#F4A8C0" transform="rotate(-22 164 126)" />
          <ellipse cx="122" cy="144" rx="6" ry="3.5" fill="#F4A8C0" transform="rotate(18 122 144)" />
          {/* Steel davara filter kaapi tumbler */}
          <g transform="translate(278 88)">
            <path d="M22 -4C18 -14 26 -20 22 -30" stroke="#6E5010" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
            <path d="M36 -2C32 -12 40 -18 36 -28" stroke="#6E5010" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
            <path d="M8 10H52L46 60H14L8 10Z" fill="#FFFDF9" stroke="#1E2620" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M2 46H58L52 68H8L2 46Z" fill="#F5D76E" stroke="#1E2620" strokeWidth="1.8" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'candle-hearth') {
    return (
      <div className={`w-full overflow-hidden bg-[#F1EAFC] relative ${className}`} aria-hidden="true">
        <svg viewBox="0 0 420 200" fill="none" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="420" height="200" fill="#F1EAFC" />
          <circle cx="210" cy="84" r="68" fill="#FDF3D7" fillOpacity="0.65" />
          <circle cx="210" cy="84" r="38" fill="#FDF3D7" />
          {/* Grounded candle & calm botanical sprigs */}
          <path d="M210 54 C218 68, 218 80, 210 86 C202 80, 202 68, 210 54 Z" fill="#F6B26B" stroke="#6E5010" strokeWidth="1.5" />
          <rect x="188" y="92" width="44" height="68" rx="10" fill="#FFFDF9" stroke="#4B3073" strokeWidth="1.8" />
          <line x1="110" y1="160" x2="310" y2="160" stroke="#4B3073" strokeOpacity="0.28" strokeWidth="2" strokeLinecap="round" />
          <path d="M138 158 C134 134, 146 116, 160 108" stroke="#4B3073" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="144" cy="128" rx="8" ry="4" fill="#9FD3B4" transform="rotate(-35 144 128)" />
          <path d="M282 158 C286 134, 274 116, 260 108" stroke="#4B3073" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="276" cy="128" rx="8" ry="4" fill="#9FD3B4" transform="rotate(35 276 128)" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`w-full overflow-hidden bg-[#E7F2EA] relative ${className}`} aria-hidden="true">
      <svg viewBox="0 0 420 200" fill="none" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect width="420" height="200" fill="#E7F2EA" />
        <circle cx="324" cy="104" r="68" fill="#FDF3D7" fillOpacity="0.7" />
        <rect x="128" y="38" width="164" height="124" rx="18" fill="#FFFDF9" stroke="#254D32" strokeWidth="1.8" />
        <line x1="156" y1="74" x2="264" y2="74" stroke="#254D32" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        <line x1="156" y1="98" x2="246" y2="98" stroke="#254D32" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        <line x1="156" y1="122" x2="224" y2="122" stroke="#254D32" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        <circle cx="256" cy="126" r="14" fill="#F5D76E" />
      </svg>
    </div>
  );
}

export function GachaponIllustration({ wobbling }: { wobbling: boolean }) {
  return (
    <svg
      viewBox="0 0 220 250"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-44 h-48 sm:w-48 sm:h-52 mx-auto select-none ${wobbling ? 'animate-gacha-wobble' : ''}`}
      aria-hidden="true"
    >
      <rect x="66" y="14" width="88" height="18" rx="9" fill="var(--flag-1)" stroke="#1E2620" strokeWidth="2" />
      <circle cx="110" cy="96" r="68" fill="#FFFDF9" stroke="#1E2620" strokeWidth="2" />
      <g>
        <circle cx="82" cy="112" r="16" fill="var(--flag-3)" stroke="#1E2620" strokeWidth="1.6" />
        <path d="M66 112H98" stroke="#1E2620" strokeWidth="1.4" />
        <circle cx="114" cy="118" r="16" fill="var(--flag-4)" stroke="#1E2620" strokeWidth="1.6" />
        <path d="M98 118H130" stroke="#1E2620" strokeWidth="1.4" />
        <circle cx="140" cy="104" r="16" fill="var(--flag-6)" stroke="#1E2620" strokeWidth="1.6" />
        <path d="M124 104H156" stroke="#1E2620" strokeWidth="1.4" />
        <circle cx="98" cy="84" r="16" fill="var(--flag-5)" stroke="#1E2620" strokeWidth="1.6" />
        <path d="M82 84H114" stroke="#1E2620" strokeWidth="1.4" />
        <circle cx="128" cy="76" r="15" fill="var(--flag-1)" stroke="#1E2620" strokeWidth="1.6" />
        <path d="M113 76H143" stroke="#1E2620" strokeWidth="1.4" />
      </g>
      <path d="M64 68C70 50 86 40 104 38" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
      <rect x="46" y="152" width="128" height="82" rx="22" fill="var(--flag-3)" stroke="#1E2620" strokeWidth="2" />
      <circle cx="110" cy="184" r="16" fill="#FFFDF9" stroke="#1E2620" strokeWidth="2" />
      <rect x="98" y="180" width="24" height="8" rx="4" fill="#1E2620" />
      <rect x="86" y="208" width="48" height="18" rx="7" fill="#1E2620" />
      <circle cx="110" cy="217" r="6" fill="var(--flag-4)" />
    </svg>
  );
}
