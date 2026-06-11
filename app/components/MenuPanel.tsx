'use client'

import { useState } from 'react'

const ITEMS   = ['New Game', 'Load Game', 'Movies', 'Options', 'Quit']
const ROW_H   = 42   // px — each button row
const ROW_GAP = 3    // px — gap (container bg shows through as dark separator)
const V_PAD   = 10   // px — top/bottom padding inside the button block
const H_PAD   = 45   // px — left/right padding (centers text inside the barrel)

// Total height: V_PAD + 5×ROW_H + 4×ROW_GAP + V_PAD = 242
const SVG_H = V_PAD + ITEMS.length * ROW_H + (ITEMS.length - 1) * ROW_GAP + V_PAD

/*
 * Barrel-shaped SVG button paths.
 * Rows widen towards the middle (rows 2-4) and taper at top (row 1) and
 * bottom (row 5), reproducing the KOTOR panel's curved side caps in one
 * unified shape.
 *
 * y-coords are derived from V_PAD=10, ROW_H=42, ROW_GAP=3 so the SVG
 * rows sit exactly under the transparent HTML buttons that overlay them.
 */
const BARREL_ROWS = [
  //          top-L   top-R          ctrl-R         bot-R   bot-L          ctrl-L
  /* row 1 */ 'M 45,10  L 355,10  Q 365,31  372,52  L 28,52  Q 35,31  45,10  Z',
  /* row 2 */ 'M 27,55  L 373,55  Q 378,76  381,97  L 19,97  Q 22,76  27,55  Z',
  /* row 3 */ 'M 19,100 L 381,100 Q 383,121 383,142 L 17,142 Q 17,121 19,100 Z',
  /* row 4 */ 'M 17,145 L 383,145 Q 381,166 376,187 L 24,187 Q 19,166 17,145 Z',
  /* row 5 */ 'M 25,190 L 375,190 Q 367,211 355,232 L 45,232 Q 33,211 25,190 Z',
]

export default function MenuPanel() {
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingRight: '5vw',
        zIndex: 10,
      }}
    >
      {/* ── Outer panel ── */}
      <div
        style={{
          width: 'clamp(420px, 46vw, 620px)',
          background: '#070d1c',
          borderRadius: 22,
          border: '1px solid rgba(22, 60, 110, 0.45)',
          padding: '2.5rem 2.5rem 4rem',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.8rem',
        }}
      >
        {/* ── Logo slot — drop /public/logo.png to fill ── */}
        <div
          style={{
            width: '100%',
            height: 'clamp(130px, 17vh, 200px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src="/logo.png"
            alt="logo"
            style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
            onError={e => {
              (e.currentTarget as HTMLImageElement).style.visibility = 'hidden'
            }}
          />
        </div>

        {/* ── Button block ── */}
        <ButtonGroup hovered={hovered} onHover={setHovered} />
      </div>
    </div>
  )
}

function ButtonGroup({
  hovered,
  onHover,
}: {
  hovered: string | null
  onHover: (v: string | null) => void
}) {
  return (
    /*
     * position:relative wrapper — the SVG is absolute behind the HTML buttons.
     * overflow:visible so the barrel sides (wider than the wrapper) show through.
     */
    <div style={{ position: 'relative', width: '100%', overflow: 'visible' }}>

      {/* SVG barrel — drawn behind the transparent HTML buttons */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          overflow: 'visible',
        }}
      >
        <svg
          viewBox={`0 0 400 ${SVG_H}`}
          width="100%"
          height="100%"
          preserveAspectRatio="none"
          overflow="visible"
        >
          <defs>
            {/* Subtle edge highlight on each row */}
            <linearGradient id="rowEdge" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="rgba(40,110,180,0.18)" />
              <stop offset="50%"  stopColor="rgba(70,160,220,0.42)" />
              <stop offset="100%" stopColor="rgba(40,110,180,0.18)" />
            </linearGradient>
          </defs>

          {BARREL_ROWS.map((d, i) => (
            <path
              key={i}
              d={d}
              fill={hovered === ITEMS[i] ? '#27588a' : '#1e4568'}
              stroke="url(#rowEdge)"
              strokeWidth={1.5}
            />
          ))}
        </svg>
      </div>

      {/* Transparent HTML buttons — provide the hover events and text */}
      <div
        style={{
          position:      'relative',
          zIndex:        1,
          padding:       `${V_PAD}px ${H_PAD}px`,
          display:       'flex',
          flexDirection: 'column',
          gap:           ROW_GAP,
        }}
      >
        {ITEMS.map(item => (
          <button
            key={item}
            onMouseEnter={() => onHover(item)}
            onMouseLeave={() => onHover(null)}
            style={{
              height:        ROW_H,
              width:         '100%',
              background:    'transparent',
              border:        'none',
              borderRadius:  0,
              color:         hovered === item ? '#88daef' : '#5bc8e8',
              fontFamily:    'var(--font-orbitron)',
              fontSize:      'clamp(0.58rem, 0.9vw, 0.70rem)',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              fontWeight:    400,
              cursor:        'pointer',
              outline:       'none',
              transition:    'color 0.12s ease',
            }}
          >
            {item}
          </button>
        ))}
      </div>

    </div>
  )
}
