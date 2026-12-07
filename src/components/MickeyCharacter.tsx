import { motion } from 'motion/react';

export type MickeyMood = 'idle' | 'speaking' | 'listening' | 'happy' | 'retry';

interface MickeyHeadProps {
  mood: MickeyMood;
  className?: string;
  customImageUrl?: string | null;
}

export function MickeyHead({
  mood,
  className = '',
  customImageUrl,
}: MickeyHeadProps) {
  const isSpeaking = mood === 'speaking';
  const isListening = mood === 'listening';
  const isRetry = mood === 'retry';
  const isHappy = mood === 'happy';

  if (customImageUrl) {
    return (
      <motion.div
        className={`relative select-none flex items-center justify-center ${className}`}
        animate={
          isListening
            ? { rotate: [-2.5, 2.5, -2.5], y: [0, -4, 0] }
            : isRetry
              ? { rotate: [0, -6, 4, 0] }
              : isSpeaking
                ? { y: [0, -3, 0], scale: [1, 1.03, 1] }
                : { y: [0, -4, 0] }
        }
        transition={{
          duration: isSpeaking ? 0.42 : isListening ? 1.3 : 3.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <img
          src={customImageUrl}
          alt="Mickey Mouse portrait"
          referrerPolicy="no-referrer"
          className="w-56 h-56 sm:w-64 sm:h-64 object-contain drop-shadow-[0_14px_22px_rgba(15,23,42,0.14)]"
        />
      </motion.div>
    );
  }

  return (
    <motion.div
      className={`relative select-none flex items-center justify-center ${className}`}
      animate={
        isListening
          ? { rotate: [-2.5, 2.5, -2.5], y: [0, -4, 0] }
          : isRetry
            ? { rotate: [0, -6, 4, 0] }
            : isSpeaking
              ? { y: [0, -3, 0], scale: [1, 1.015, 1] }
              : { y: [0, -4, 0] }
      }
      transition={{
        duration: isSpeaking ? 0.42 : isListening ? 1.3 : 3.2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <svg
        viewBox="0 0 320 295"
        className="w-60 h-56 sm:w-72 sm:h-64 drop-shadow-[0_14px_22px_rgba(15,23,42,0.14)]"
        role="img"
        aria-label="Classic Mickey Mouse smiling portrait"
      >
        <defs>
          <radialGradient id="mickeyFur" cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#27272A" />
            <stop offset="65%" stopColor="#111113" />
            <stop offset="100%" stopColor="#09090B" />
          </radialGradient>
          <radialGradient id="mickeyFaceGrad" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#FFE9D6" />
            <stop offset="78%" stopColor="#FFD9BC" />
            <stop offset="100%" stopColor="#F5C4A1" />
          </radialGradient>
          <radialGradient id="cheekBlush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FB7185" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FB7185" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Iconic Left & Right Round Ears (Three-circle classic Mickey silhouette) */}
        <motion.circle
          cx="74"
          cy="72"
          r="53"
          fill="url(#mickeyFur)"
          animate={isListening ? { scale: [1, 1.06, 1] } : undefined}
          transition={{ duration: 0.85, repeat: Infinity }}
          style={{ transformOrigin: '92px 90px' }}
        />
        <motion.circle
          cx="246"
          cy="72"
          r="53"
          fill="url(#mickeyFur)"
          animate={isListening ? { scale: [1, 1.06, 1] } : undefined}
          transition={{ duration: 0.85, delay: 0.22, repeat: Infinity }}
          style={{ transformOrigin: '228px 90px' }}
        />

        {/* Main Round Head */}
        <circle cx="160" cy="166" r="88" fill="url(#mickeyFur)" />

        {/* Classic Widow's-Peak Heart Face Mask + Wide Rounded Cheeks */}
        <path
          d="M 160 112
             C 146 92, 108 92, 104 134
             C 102 150, 106 162, 108 168
             C 82 174, 74 196, 86 216
             C 98 236, 126 248, 160 248
             C 194 248, 222 236, 234 216
             C 246 196, 238 174, 212 168
             C 214 162, 218 150, 216 134
             C 212 92, 174 92, 160 112 Z"
          fill="url(#mickeyFaceGrad)"
        />

        {/* Subtle Cheek Glow */}
        <ellipse
          cx="106"
          cy="196"
          rx="18"
          ry="11"
          fill="url(#cheekBlush)"
          opacity={isHappy ? 1 : 0.65}
        />
        <ellipse
          cx="214"
          cy="196"
          rx="18"
          ry="11"
          fill="url(#cheekBlush)"
          opacity={isHappy ? 1 : 0.65}
        />

        {/* Expressive Tall Oval Eyes (Closely set above the nose bridge) */}
        <motion.g
          animate={{ scaleY: [1, 1, 0.06, 1, 1] }}
          transition={{
            duration: 4.0,
            times: [0, 0.92, 0.95, 0.98, 1],
            repeat: Infinity,
          }}
          style={{ transformOrigin: '160px 146px' }}
        >
          {/* Left Eye */}
          <ellipse
            cx="141"
            cy="144"
            rx="13.5"
            ry="26"
            fill="#FFFFFF"
            stroke="#111113"
            strokeWidth="2.6"
          />
          <ellipse cx="143.5" cy="149" rx="7.5" ry="14" fill="#111113" />
          {/* Classic pie-cut shine */}
          <path
            d="M 144 148 L 151 141 A 8 8 0 0 1 151 151 Z"
            fill="#FFFFFF"
          />
          <circle cx="140" cy="142" r="2.2" fill="#FFFFFF" />

          {/* Right Eye */}
          <ellipse
            cx="179"
            cy="144"
            rx="13.5"
            ry="26"
            fill="#FFFFFF"
            stroke="#111113"
            strokeWidth="2.6"
          />
          <ellipse cx="176.5" cy="149" rx="7.5" ry="14" fill="#111113" />
          <path
            d="M 177 148 L 184 141 A 8 8 0 0 1 184 151 Z"
            fill="#FFFFFF"
          />
          <circle cx="174" cy="142" r="2.2" fill="#FFFFFF" />
        </motion.g>

        {/* Attentive Eyebrow Hint when listening */}
        {isListening && (
          <>
            <path
              d="M 122 110 Q 138 100 151 108"
              fill="none"
              stroke="#111113"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M 169 108 Q 182 100 198 110"
              fill="none"
              stroke="#111113"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Nose Bridge Crease & Muzzle Fold */}
        <path
          d="M 134 170 Q 160 158 186 170"
          fill="none"
          stroke="#111113"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Classic Shiny Black Oval Nose */}
        <ellipse cx="160" cy="176" rx="19.5" ry="12" fill="#111113" />
        <ellipse
          cx="153"
          cy="171.5"
          rx="6.5"
          ry="3"
          transform="rotate(-10 153 171.5)"
          fill="#FFFFFF"
          opacity="0.78"
        />

        {/* Wide Cheek Smile Line + Dimple Brackets */}
        <path
          d="M 106 189 Q 160 220 214 189"
          fill="none"
          stroke="#111113"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M 102 184 Q 108 189 105 196"
          fill="none"
          stroke="#111113"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M 218 184 Q 212 189 215 196"
          fill="none"
          stroke="#111113"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Joyful Open Smile (Always warm, animates smoothly when speaking) */}
        <motion.g
          animate={
            isSpeaking
              ? { scaleY: [0.35, 1, 0.5, 0.95, 0.35] }
              : isHappy
                ? { scaleY: [1, 1.06, 1] }
                : { scaleY: 0.85 }
          }
          transition={{
            duration: isSpeaking ? 0.34 : 1.6,
            repeat: isSpeaking || isHappy ? Infinity : 0,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: '160px 199px' }}
        >
          <path
            d="M 124 197 Q 160 214 196 197 Q 192 234 160 234 Q 128 234 124 197 Z"
            fill="#69121B"
            stroke="#111113"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Heart-shaped Two-Lobe Classic Pink Tongue */}
          <path
            d="M 136 223 Q 148 210 160 218 Q 172 210 184 223 Q 174 233 160 233 Q 146 233 136 223 Z"
            fill="#FB7185"
          />
        </motion.g>

        {/* Chin Curve */}
        <path
          d="M 142 240 Q 160 246 178 240"
          fill="none"
          stroke="#111113"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Classic Red Bow Tie Collar Accent */}
        <g transform="translate(160, 263)">
          <path
            d="M 0 0 L -25 -12 L -25 12 Z"
            fill="#DC2626"
            stroke="#111113"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M 0 0 L 25 -12 L 25 12 Z"
            fill="#DC2626"
            stroke="#111113"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle
            cx="0"
            cy="0"
            r="7"
            fill="#EF4444"
            stroke="#111113"
            strokeWidth="2.5"
          />
        </g>
      </svg>
    </motion.div>
  );
}

interface DancingMickeyProps {
  danceKey: number;
  customImageUrl?: string | null;
}

export function DancingMickey({ danceKey, customImageUrl }: DancingMickeyProps) {
  const confettiPieces = [
    { x: -140, y: -100, color: '#DC2626', delay: 0 },
    { x: 145, y: -95, color: '#EAB308', delay: 0.1 },
    { x: -115, y: 25, color: '#0284C7', delay: 0.15 },
    { x: 120, y: 20, color: '#059669', delay: 0.2 },
    { x: -75, y: -130, color: '#EAB308', delay: 0.08 },
    { x: 75, y: -125, color: '#DC2626', delay: 0.18 },
  ];

  return (
    <div
      key={danceKey}
      className="relative flex flex-col items-center justify-center py-2 select-none"
    >
      {/* Floating Musical Notes */}
      <motion.div
        className="absolute top-2 left-6 sm:left-14 text-2xl font-bold text-red-600 pointer-events-none"
        animate={{ y: [0, -24, 0], x: [0, -6, 0], opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        ♪
      </motion.div>
      <motion.div
        className="absolute top-4 right-6 sm:right-14 text-3xl font-bold text-amber-500 pointer-events-none"
        animate={{ y: [0, -28, 0], x: [0, 8, 0], opacity: [0.45, 1, 0.45] }}
        transition={{
          duration: 1.35,
          delay: 0.25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        ♫
      </motion.div>
      <motion.div
        className="absolute bottom-16 left-8 sm:left-16 text-xl font-bold text-sky-600 pointer-events-none"
        animate={{ y: [0, -18, 0], opacity: [0.35, 1, 0.35] }}
        transition={{
          duration: 1.7,
          delay: 0.45,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        ♫
      </motion.div>

      {/* Confetti Star Bursts */}
      {confettiPieces.map((p, idx) => (
        <motion.div
          key={idx}
          className="absolute w-3 h-3 rounded-sm pointer-events-none"
          style={{ backgroundColor: p.color, top: '50%', left: '50%' }}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
          animate={{
            x: p.x,
            y: p.y,
            scale: [0, 1.25, 0.9],
            opacity: [1, 1, 0],
            rotate: 240,
          }}
          transition={{
            duration: 1.55,
            delay: p.delay,
            repeat: Infinity,
            repeatDelay: 0.75,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Spotlight Floor Shadow */}
      <motion.div
        className="absolute bottom-2 w-44 h-5 rounded-full bg-slate-900/15 blur-[2px]"
        animate={{ scaleX: [1, 0.8, 1], opacity: [0.24, 0.12, 0.24] }}
        transition={{ duration: 0.52, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Classic Proportions Full-Body Dancing Mickey */}
      {customImageUrl ? (
        <motion.div
          animate={{
            y: [0, -14, 0, -10, 0],
            rotate: [-3, 3, -3],
          }}
          transition={{
            duration: 1.05,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <img
            src={customImageUrl}
            alt="Mickey Mouse dancing"
            referrerPolicy="no-referrer"
            className="w-64 h-64 sm:w-72 sm:h-72 object-contain drop-shadow-[0_14px_22px_rgba(15,23,42,0.16)]"
          />
        </motion.div>
      ) : (
        <motion.div
          animate={{
            y: [0, -18, 0, -12, 0],
            rotate: [-4.5, 4.5, -4.5],
          }}
          transition={{
            duration: 1.05,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
        <svg
          viewBox="0 0 320 350"
          className="w-64 h-72 sm:w-72 sm:h-80 drop-shadow-[0_14px_22px_rgba(15,23,42,0.16)]"
          role="img"
          aria-label="Classic Mickey Mouse dancing happily"
        >
          <defs>
            <radialGradient id="danceFur" cx="42%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#27272A" />
              <stop offset="70%" stopColor="#111113" />
              <stop offset="100%" stopColor="#09090B" />
            </radialGradient>
            <linearGradient id="shortsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="60%" stopColor="#DC2626" />
              <stop offset="100%" stopColor="#B91C1C" />
            </linearGradient>
            <linearGradient id="shoeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="65%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#CA8A04" />
            </linearGradient>
          </defs>

          {/* Animated Curly Tail */}
          <motion.path
            d="M 124 248 Q 76 238 72 204 Q 70 188 85 184"
            fill="none"
            stroke="#111113"
            strokeWidth="5.5"
            strokeLinecap="round"
            animate={{ rotate: [-10, 14, -10] }}
            transition={{ duration: 0.52, repeat: Infinity }}
            style={{ transformOrigin: '124px 248px' }}
          />

          {/* Left Leg & Big Oversized Yellow Shoe */}
          <motion.g
            animate={{ rotate: [0, -20, 0, 8, 0], y: [0, -8, 0] }}
            transition={{ duration: 0.52, repeat: Infinity }}
            style={{ transformOrigin: '140px 256px' }}
          >
            <path
              d="M 140 256 L 128 302"
              stroke="#111113"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <g transform="translate(112, 314) rotate(-10)">
              <ellipse
                cx="0"
                cy="0"
                rx="30"
                ry="16"
                fill="url(#shoeGrad)"
                stroke="#111113"
                strokeWidth="3.2"
              />
              <ellipse
                cx="-8"
                cy="-5"
                rx="11"
                ry="4.5"
                fill="#FEF9C3"
                opacity="0.7"
              />
            </g>
          </motion.g>

          {/* Right Leg & Big Oversized Yellow Shoe */}
          <motion.g
            animate={{ rotate: [0, 20, 0, -8, 0], y: [0, -10, 0] }}
            transition={{ duration: 0.52, delay: 0.26, repeat: Infinity }}
            style={{ transformOrigin: '180px 256px' }}
          >
            <path
              d="M 180 256 L 194 302"
              stroke="#111113"
              strokeWidth="13"
              strokeLinecap="round"
            />
            <g transform="translate(210, 314) rotate(10)">
              <ellipse
                cx="0"
                cy="0"
                rx="30"
                ry="16"
                fill="url(#shoeGrad)"
                stroke="#111113"
                strokeWidth="3.2"
              />
              <ellipse
                cx="8"
                cy="-5"
                rx="11"
                ry="4.5"
                fill="#FEF9C3"
                opacity="0.7"
              />
            </g>
          </motion.g>

          {/* Left Arm & Cuffed 4-Finger Classic White Glove */}
          <motion.g
            animate={{ rotate: [-30, 18, -30] }}
            transition={{ duration: 0.52, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '128px 190px' }}
          >
            <path
              d="M 128 190 Q 82 178 62 142"
              fill="none"
              stroke="#111113"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <g transform="translate(55, 130) rotate(-28)">
              {/* Glove Cuff */}
              <rect
                x="-11"
                y="8"
                width="22"
                height="9"
                rx="4"
                fill="#FFFFFF"
                stroke="#111113"
                strokeWidth="2.6"
              />
              {/* Palm */}
              <ellipse
                cx="0"
                cy="-3"
                rx="19"
                ry="16"
                fill="#FFFFFF"
                stroke="#111113"
                strokeWidth="2.8"
              />
              {/* Thumb & Fingers */}
              <ellipse
                cx="16"
                cy="-9"
                rx="7"
                ry="10"
                transform="rotate(24 16 -9)"
                fill="#FFFFFF"
                stroke="#111113"
                strokeWidth="2.5"
              />
              <ellipse
                cx="-11"
                cy="-17"
                rx="5.5"
                ry="9"
                fill="#FFFFFF"
                stroke="#111113"
                strokeWidth="2.5"
              />
              <ellipse
                cx="0"
                cy="-19"
                rx="5.5"
                ry="9.5"
                fill="#FFFFFF"
                stroke="#111113"
                strokeWidth="2.5"
              />
              <ellipse
                cx="10"
                cy="-17"
                rx="5"
                ry="8.5"
                fill="#FFFFFF"
                stroke="#111113"
                strokeWidth="2.5"
              />
              {/* Classic 3 Glove Stitching Lines */}
              <path
                d="M -7 -5 L -4 4 M 0 -6 L 0 4 M 7 -5 L 4 4"
                stroke="#111113"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          </motion.g>

          {/* Right Arm & Cuffed 4-Finger Classic White Glove */}
          <motion.g
            animate={{ rotate: [30, -18, 30] }}
            transition={{ duration: 0.52, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '192px 190px' }}
          >
            <path
              d="M 192 190 Q 238 176 258 138"
              fill="none"
              stroke="#111113"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <g transform="translate(265, 126) rotate(28)">
              <rect
                x="-11"
                y="8"
                width="22"
                height="9"
                rx="4"
                fill="#FFFFFF"
                stroke="#111113"
                strokeWidth="2.6"
              />
              <ellipse
                cx="0"
                cy="-3"
                rx="19"
                ry="16"
                fill="#FFFFFF"
                stroke="#111113"
                strokeWidth="2.8"
              />
              <ellipse
                cx="-16"
                cy="-9"
                rx="7"
                ry="10"
                transform="rotate(-24 -16 -9)"
                fill="#FFFFFF"
                stroke="#111113"
                strokeWidth="2.5"
              />
              <ellipse
                cx="11"
                cy="-17"
                rx="5.5"
                ry="9"
                fill="#FFFFFF"
                stroke="#111113"
                strokeWidth="2.5"
              />
              <ellipse
                cx="0"
                cy="-19"
                rx="5.5"
                ry="9.5"
                fill="#FFFFFF"
                stroke="#111113"
                strokeWidth="2.5"
              />
              <ellipse
                cx="-10"
                cy="-17"
                rx="5"
                ry="8.5"
                fill="#FFFFFF"
                stroke="#111113"
                strokeWidth="2.5"
              />
              <path
                d="M 7 -5 L 4 4 M 0 -6 L 0 4 M -7 -5 L -4 4"
                stroke="#111113"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          </motion.g>

          {/* Compact Classic Pear Torso */}
          <ellipse cx="160" cy="204" rx="33" ry="37" fill="url(#danceFur)" />

          {/* Iconic High-Waisted Red Shorts with Two White Oval Buttons */}
          <path
            d="M 122 216 Q 160 205 198 216 L 203 258 Q 182 268 162 256 L 160 251 L 158 256 Q 138 268 117 258 Z"
            fill="url(#shortsGrad)"
            stroke="#111113"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <ellipse
            cx="145"
            cy="235"
            rx="6.8"
            ry="10.5"
            fill="#FFFFFF"
            stroke="#111113"
            strokeWidth="2"
          />
          <ellipse
            cx="175"
            cy="235"
            rx="6.8"
            ry="10.5"
            fill="#FFFFFF"
            stroke="#111113"
            strokeWidth="2"
          />

          {/* Iconic Large Classic Head (Authentic Disney head-to-body ratio) */}
          <g transform="translate(160, 114) scale(0.66)">
            <circle cx="-86" cy="-94" r="53" fill="url(#danceFur)" />
            <circle cx="86" cy="-94" r="53" fill="url(#danceFur)" />
            <circle cx="0" cy="0" r="88" fill="url(#danceFur)" />
            <path
              d="M 0 -54
                 C -14 -74, -52 -74, -56 -32
                 C -58 -16, -54 -4, -52 2
                 C -78 8, -86 30, -74 50
                 C -62 70, -34 82, 0 82
                 C 34 82, 62 70, 74 50
                 C 86 30, 78 8, 52 2
                 C 54 -4, 58 -16, 56 -32
                 C 52 -74, 14 -74, 0 -54 Z"
              fill="#FFE2C8"
            />
            <ellipse cx="-54" cy="30" rx="16" ry="10" fill="#FB7185" opacity="0.45" />
            <ellipse cx="54" cy="30" rx="16" ry="10" fill="#FB7185" opacity="0.45" />
            <ellipse
              cx="-19"
              cy="-22"
              rx="13.5"
              ry="26"
              fill="#FFFFFF"
              stroke="#111113"
              strokeWidth="3"
            />
            <ellipse
              cx="19"
              cy="-22"
              rx="13.5"
              ry="26"
              fill="#FFFFFF"
              stroke="#111113"
              strokeWidth="3"
            />
            <ellipse cx="-16.5" cy="-17" rx="7.5" ry="14" fill="#111113" />
            <path d="M -16 -18 L -9 -25 A 8 8 0 0 1 -9 -15 Z" fill="#FFFFFF" />
            <ellipse cx="16.5" cy="-17" rx="7.5" ry="14" fill="#111113" />
            <path d="M 17 -18 L 24 -25 A 8 8 0 0 1 24 -15 Z" fill="#FFFFFF" />
            <path
              d="M -26 4 Q 0 -8 26 4"
              fill="none"
              stroke="#111113"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <ellipse cx="0" cy="10" rx="19.5" ry="12" fill="#111113" />
            <ellipse cx="-7" cy="5.5" rx="6" ry="2.8" fill="#FFFFFF" opacity="0.78" />
            <path
              d="M -54 23 Q 0 54 54 23"
              fill="none"
              stroke="#111113"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M -36 31 Q 0 48 36 31 Q 32 68 0 68 Q -32 68 -36 31 Z"
              fill="#69121B"
              stroke="#111113"
              strokeWidth="3"
            />
            <path
              d="M -24 57 Q 0 44 24 57 Q 14 67 0 67 Q -14 67 -24 57 Z"
              fill="#FB7185"
            />
          </g>
        </svg>
        </motion.div>
      )}
    </div>
  );
}
