import type { ArticleIllustrationKey } from '../types/frolic';

export function DaisyPrismLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="20" cy="8.5" rx="4.2" ry="6.5" fill="var(--flag-1)" />
      <ellipse
        cx="29.8"
        cy="14.2"
        rx="4.2"
        ry="6.5"
        transform="rotate(60 29.8 14.2)"
        fill="var(--flag-2)"
      />
      <ellipse
        cx="29.8"
        cy="25.8"
        rx="4.2"
        ry="6.5"
        transform="rotate(120 29.8 25.8)"
        fill="var(--flag-3)"
      />
      <ellipse cx="20" cy="31.5" rx="4.2" ry="6.5" fill="var(--flag-4)" />
      <ellipse
        cx="10.2"
        cy="25.8"
        rx="4.2"
        ry="6.5"
        transform="rotate(60 10.2 25.8)"
        fill="var(--flag-5)"
      />
      <ellipse
        cx="10.2"
        cy="14.2"
        rx="4.2"
        ry="6.5"
        transform="rotate(120 10.2 14.2)"
        fill="var(--flag-2)"
      />
      <circle cx="20" cy="20" r="6.8" fill="#FFFDF9" stroke="#1E2620" strokeWidth="1.6" />
      <path
        d="M20 15.2L21.3 18.7L24.8 20L21.3 21.3L20 24.8L18.7 21.3L15.2 20L18.7 18.7L20 15.2Z"
        fill="#1E2620"
      />
    </svg>
  );
}

export function WavyDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-5 sm:h-7"
        preserveAspectRatio="none"
      >
        <path
          d="M0 16C75 4 150 28 225 16C300 4 375 28 450 16C525 4 600 28 675 16C750 4 825 28 900 16C975 4 1050 28 1125 16C1162.5 10 1181.25 13 1200 16"
          stroke="rgba(30, 38, 32, 0.12)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function HeroPicnicScene() {
  return (
    <div
      className="relative w-full h-full min-h-[300px] sm:min-h-[360px] rounded-[28px] overflow-hidden border-[1.5px] border-[#1E2620]/10 bg-[#FFFDF9] shadow-[0_14px_34px_-16px_rgba(30,38,32,0.14)]"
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
        <circle cx="430" cy="82" r="72" fill="var(--flag-2)" fillOpacity="0.45" />
        <circle cx="430" cy="82" r="44" fill="var(--flag-2)" />
        {/* Sun rays */}
        <g stroke="#6E5010" strokeWidth="1.5" strokeLinecap="round" opacity="0.45">
          <line x1="430" y1="20" x2="430" y2="28" />
          <line x1="430" y1="136" x2="430" y2="144" />
          <line x1="368" y1="82" x2="376" y2="82" />
          <line x1="484" y1="82" x2="492" y2="82" />
          <line x1="386" y1="38" x2="392" y2="44" />
          <line x1="468" y1="120" x2="474" y2="126" />
          <line x1="474" y1="38" x2="468" y2="44" />
          <line x1="392" y1="120" x2="386" y2="126" />
        </g>

        {/* Soft clouds */}
        <path
          d="M52 96C52 84 63 75 76 77C82 64 99 59 112 66C121 61 135 66 139 77C150 78 158 86 158 96C158 105 150 111 140 111H68C58 111 52 105 52 96Z"
          fill="#FFFFFF"
          stroke="#1E2620"
          strokeOpacity="0.12"
          strokeWidth="1.5"
        />
        <path
          d="M225 64C225 56 232 50 241 51C246 43 259 41 267 47C275 45 285 51 286 60C293 61 298 66 298 72C298 78 293 82 286 82H236C229 82 225 77 225 64Z"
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
          fill="var(--flag-3)"
          fillOpacity="0.45"
        />

        {/* Bunting pennant banner strung gently across top */}
        <path
          d="M-8 136Q270 188 548 124"
          stroke="#1E2620"
          strokeOpacity="0.28"
          strokeWidth="1.5"
          fill="none"
        />
        <polygon points="48,146 76,151 60,176" fill="var(--flag-1)" />
        <polygon points="104,155 132,159 116,184" fill="var(--flag-2)" />
        <polygon points="164,161 192,164 177,189" fill="var(--flag-3)" />
        <polygon points="224,165 252,166 238,191" fill="var(--flag-4)" />
        <polygon points="284,164 312,163 298,188" fill="var(--flag-5)" />
        <polygon points="344,160 372,157 359,182" fill="var(--flag-1)" />
        <polygon points="402,153 430,148 419,173" fill="var(--flag-2)" />
        <polygon points="460,142 488,136 478,161" fill="var(--flag-4)" />

        {/* Picnic Blanket shifted up so foreground meadow stays spacious */}
        <g transform="translate(0 -32)">
          <path
            d="M116 300L376 266L458 358L182 400L116 300Z"
            fill="#FFFFFF"
            stroke="#1E2620"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Woven pastel stripes on picnic blanket */}
          <path
            d="M148 296L214 395"
            stroke="var(--flag-1)"
            strokeWidth="16"
            strokeOpacity="0.45"
          />
          <path
            d="M222 286L294 383"
            stroke="var(--flag-2)"
            strokeWidth="16"
            strokeOpacity="0.5"
          />
          <path
            d="M298 276L374 371"
            stroke="var(--flag-4)"
            strokeWidth="16"
            strokeOpacity="0.45"
          />
          <path
            d="M146 346L412 308"
            stroke="var(--flag-5)"
            strokeWidth="14"
            strokeOpacity="0.35"
          />
          <path
            d="M116 300L376 266L458 358L182 400L116 300Z"
            fill="none"
            stroke="#1E2620"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Open Sketchbook on blanket */}
          <g transform="translate(188 286) rotate(-7)">
            <rect
              x="0"
              y="0"
              width="52"
              height="64"
              rx="5"
              fill="#FFFDF9"
              stroke="#1E2620"
              strokeWidth="1.6"
            />
            <rect
              x="52"
              y="0"
              width="52"
              height="64"
              rx="5"
              fill="#FCF9F3"
              stroke="#1E2620"
              strokeWidth="1.6"
            />
            <circle cx="26" cy="28" r="11" fill="var(--flag-2)" />
            <path d="M16 48C22 42 32 42 38 48" stroke="#254D32" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="64" y1="18" x2="92" y2="18" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="64" y1="28" x2="88" y2="28" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="64" y1="38" x2="94" y2="38" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="78" cy="50" r="5" fill="var(--flag-1)" />
          </g>

          {/* Two steaming ceramic chai mugs */}
          <g transform="translate(322 288)">
            <path
              d="M14 -4C11 -11 17 -15 14 -22"
              stroke="#5A665D"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.6"
            />
            <path
              d="M24 -6C21 -13 27 -17 24 -24"
              stroke="#5A665D"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.6"
            />
            <rect
              x="2"
              y="4"
              width="34"
              height="34"
              rx="8"
              fill="var(--flag-1)"
              stroke="#1E2620"
              strokeWidth="1.6"
            />
            <path
              d="M36 12H42C45.5 12 48 14.5 48 18V22C48 25.5 45.5 28 42 28H36"
              stroke="#1E2620"
              strokeWidth="1.6"
              fill="none"
            />
            <ellipse cx="19" cy="6" rx="15" ry="4" fill="#6E5010" fillOpacity="0.7" />
          </g>

          <g transform="translate(274 334)">
            <rect
              x="2"
              y="4"
              width="30"
              height="30"
              rx="8"
              fill="var(--flag-4)"
              stroke="#1E2620"
              strokeWidth="1.6"
            />
            <path
              d="M32 11H37C40 11 42 13 42 16V19C42 22 40 24 37 24H32"
              stroke="#1E2620"
              strokeWidth="1.6"
              fill="none"
            />
            <ellipse cx="17" cy="6" rx="13" ry="3.5" fill="#6E5010" fillOpacity="0.65" />
          </g>

          {/* Little plate of fruit / pastries */}
          <g transform="translate(366 324)">
            <ellipse cx="26" cy="20" rx="26" ry="12" fill="#FFFDF9" stroke="#1E2620" strokeWidth="1.5" />
            <circle cx="16" cy="17" r="7" fill="var(--flag-2)" stroke="#1E2620" strokeWidth="1.3" />
            <circle cx="31" cy="15" r="7" fill="var(--flag-5)" stroke="#1E2620" strokeWidth="1.3" />
            <circle cx="24" cy="23" r="6" fill="var(--flag-3)" stroke="#1E2620" strokeWidth="1.3" />
          </g>
        </g>

        {/* Meadow wildflowers in foreground */}
        <g>
          <path d="M74 366C72 342 80 326 78 308" stroke="#254D32" strokeWidth="2" strokeLinecap="round" />
          <circle cx="78" cy="300" r="10" fill="var(--flag-1)" />
          <circle cx="78" cy="300" r="4" fill="#FDF3D7" />

          <path d="M102 374C106 352 102 338 110 324" stroke="#254D32" strokeWidth="2" strokeLinecap="round" />
          <circle cx="112" cy="316" r="8" fill="var(--flag-2)" />
          <circle cx="112" cy="316" r="3" fill="#1E2620" />

          <path d="M466 368C462 342 470 324 464 302" stroke="#254D32" strokeWidth="2" strokeLinecap="round" />
          <circle cx="464" cy="294" r="11" fill="var(--flag-5)" />
          <circle cx="464" cy="294" r="4.5" fill="#FFFDF9" />

          <path d="M440 378C436 358 442 344 436 330" stroke="#254D32" strokeWidth="2" strokeLinecap="round" />
          <circle cx="436" cy="322" r="8" fill="var(--flag-4)" />
          <circle cx="436" cy="322" r="3" fill="#FDF3D7" />
        </g>
      </svg>

      {/* Tactile corner zine stamp tucked cleanly in meadow foreground */}
      <div className="absolute bottom-3.5 left-4 bg-[#FFFDF9]/95 backdrop-blur-sm border-[1.5px] border-[#1E2620]/12 rounded-full px-3.5 py-1.5 shadow-sm">
        <p className="font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D]">
          ISSUE 04 · SUNDAY MEADOW EDITION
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
          <circle cx="315" cy="72" r="56" fill="#FDF3D7" />
          <circle cx="315" cy="72" r="34" fill="#F7D486" />
          <path d="M0 142C90 112 185 120 278 144C340 160 385 152 420 136V200H0V142Z" fill="#E7F2EA" />
          <path d="M0 168C110 148 210 156 320 176C365 184 398 180 420 172V200H0V168Z" fill="#9FD3B4" fillOpacity="0.65" />
          <g transform="translate(88 94)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#7D2E3B" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="5" fill="#F29CA3" />
            <line x1="0" y1="14" x2="0" y2="54" stroke="#254D32" strokeWidth="2" />
          </g>
          <g transform="translate(138 110)">
            <circle cx="0" cy="0" r="11" fill="#F1EAFC" stroke="#4B3073" strokeWidth="1.5" />
            <circle cx="0" cy="0" r="4" fill="#F7D486" />
            <line x1="0" y1="11" x2="0" y2="42" stroke="#254D32" strokeWidth="2" />
          </g>
        </svg>
      </div>
    );
  }

  if (variant === 'quiet-teacup') {
    return (
      <div className={`w-full overflow-hidden bg-[#E7F2EA] relative ${className}`} aria-hidden="true">
        <svg viewBox="0 0 420 200" fill="none" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <rect width="420" height="200" fill="#E7F2EA" />
          <circle cx="96" cy="100" r="76" fill="#FFFFFF" fillOpacity="0.55" />
          <rect x="44" y="148" width="332" height="12" rx="6" fill="#254D32" fillOpacity="0.16" />
          {/* Open book */}
          <g transform="translate(76 92)">
            <rect x="0" y="12" width="56" height="44" rx="5" fill="#FFFDF9" stroke="#254D32" strokeWidth="1.7" />
            <rect x="56" y="12" width="56" height="44" rx="5" fill="#FCF9F3" stroke="#254D32" strokeWidth="1.7" />
            <line x1="12" y1="26" x2="44" y2="26" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="12" y1="36" x2="40" y2="36" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="68" y1="26" x2="100" y2="26" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="68" y1="36" x2="94" y2="36" stroke="#5A665D" strokeWidth="1.5" strokeLinecap="round" />
          </g>
          {/* Warm teacup */}
          <g transform="translate(244 82)">
            <path d="M24 0C20 -10 28 -16 24 -26" stroke="#254D32" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
            <path d="M40 2C36 -8 44 -14 40 -24" stroke="#254D32" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
            <path d="M8 18H62V44C62 58 50 66 35 66C20 66 8 58 8 44V18Z" fill="#FDF3D7" stroke="#254D32" strokeWidth="1.8" />
            <path d="M62 24H72C77 24 80 28 80 33C80 38 77 42 72 42H62" stroke="#254D32" strokeWidth="1.8" />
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
          {/* Kite 1 */}
          <g transform="translate(184 68) rotate(-14)">
            <polygon points="0,-34 26,0 0,34 -26,0" fill="#F29CA3" stroke="#1E2620" strokeWidth="1.6" />
            <line x1="0" y1="-34" x2="0" y2="34" stroke="#1E2620" strokeWidth="1.2" opacity="0.5" />
            <line x1="-26" y1="0" x2="26" y2="0" stroke="#1E2620" strokeWidth="1.2" opacity="0.5" />
          </g>
          {/* Kite 2 */}
          <g transform="translate(314 66) rotate(12)">
            <polygon points="0,-28 22,0 0,28 -22,0" fill="#C5B0E6" stroke="#1E2620" strokeWidth="1.6" />
            <line x1="0" y1="-28" x2="0" y2="28" stroke="#1E2620" strokeWidth="1.2" opacity="0.5" />
            <line x1="-22" y1="0" x2="22" y2="0" stroke="#1E2620" strokeWidth="1.2" opacity="0.5" />
          </g>
          {/* Confetti sparkles */}
          <circle cx="88" cy="64" r="7" fill="#9EC5EB" />
          <circle cx="122" cy="42" r="4" fill="#9FD3B4" />
          <circle cx="252" cy="116" r="6" fill="#9FD3B4" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`w-full overflow-hidden bg-[#F1EAFC] relative ${className}`} aria-hidden="true">
      <svg viewBox="0 0 420 200" fill="none" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect width="420" height="200" fill="#F1EAFC" />
        <circle cx="324" cy="104" r="68" fill="#EAEFFD" />
        <rect x="128" y="38" width="164" height="124" rx="18" fill="#FFFDF9" stroke="#4B3073" strokeWidth="1.8" />
        <line x1="156" y1="74" x2="264" y2="74" stroke="#4B3073" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        <line x1="156" y1="98" x2="246" y2="98" stroke="#4B3073" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        <line x1="156" y1="122" x2="224" y2="122" stroke="#4B3073" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        <circle cx="256" cy="126" r="14" fill="#F7D486" />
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
      {/* Top cap */}
      <rect x="66" y="14" width="88" height="18" rx="9" fill="var(--flag-1)" stroke="#1E2620" strokeWidth="2" />
      {/* Glass dome */}
      <circle cx="110" cy="96" r="68" fill="#FFFDF9" stroke="#1E2620" strokeWidth="2" />
      {/* Pastel capsules inside */}
      <g>
        <circle cx="82" cy="112" r="16" fill="var(--flag-2)" stroke="#1E2620" strokeWidth="1.6" />
        <path d="M66 112H98" stroke="#1E2620" strokeWidth="1.4" />

        <circle cx="114" cy="118" r="16" fill="var(--flag-3)" stroke="#1E2620" strokeWidth="1.6" />
        <path d="M98 118H130" stroke="#1E2620" strokeWidth="1.4" />

        <circle cx="140" cy="104" r="16" fill="var(--flag-5)" stroke="#1E2620" strokeWidth="1.6" />
        <path d="M124 104H156" stroke="#1E2620" strokeWidth="1.4" />

        <circle cx="98" cy="84" r="16" fill="var(--flag-4)" stroke="#1E2620" strokeWidth="1.6" />
        <path d="M82 84H114" stroke="#1E2620" strokeWidth="1.4" />

        <circle cx="128" cy="76" r="15" fill="var(--flag-1)" stroke="#1E2620" strokeWidth="1.6" />
        <path d="M113 76H143" stroke="#1E2620" strokeWidth="1.4" />
      </g>
      {/* Glass sheen */}
      <path d="M64 68C70 50 86 40 104 38" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.9" />
      {/* Machine body */}
      <rect x="46" y="152" width="128" height="82" rx="22" fill="var(--flag-2)" stroke="#1E2620" strokeWidth="2" />
      {/* Twist dial */}
      <circle cx="110" cy="184" r="16" fill="#FFFDF9" stroke="#1E2620" strokeWidth="2" />
      <rect x="98" y="180" width="24" height="8" rx="4" fill="#1E2620" />
      {/* Dispenser chute */}
      <rect x="86" y="208" width="48" height="18" rx="7" fill="#1E2620" />
      <circle cx="110" cy="217" r="6" fill="var(--flag-3)" />
    </svg>
  );
}
