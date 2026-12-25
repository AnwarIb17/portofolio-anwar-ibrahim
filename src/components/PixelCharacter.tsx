// Karakter pixel-art 16 x 22 sel (1 sel = 4 px). Dua pose kaki untuk animasi jalan.
import type { Ref } from 'react'

const PALETTE: Record<string, string> = {
  R: '#ef5a3c', // topi
  h: '#4a2c1d', // rambut
  s: '#f7c59b', // kulit
  e: '#1b1436', // mata
  b: '#f0a13a', // tas punggung
  t: '#22b08f', // baju
  p: '#364a91', // celana
  k: '#2a2030', // sepatu
}

const BODY = [
  '......RRRR......',
  '....RRRRRRRR....',
  '...RRRRRRRRRR...',
  '...RRRRRRRRRRRR.',
  '...hhhssssss....',
  '...hhssssssss...',
  '...hsssssssss...',
  '....sesssses....',
  '...hsssssssss...',
  '....ssssssss....',
  '.....ssssss.....',
  '..bbtttttttt....',
  '..bbttttttttt...',
  '..bbtttsssttt...',
  '..bbttttttttt...',
  '...bttttttttt...',
  '...ppppppppp....',
]

const LEGS_A = [
  '..ppppppppppp...',
  '..pppp...pppp...',
  '..ppp.....ppp...',
  '..kkk.....kkk...',
  '.kkkkk...kkkkk..',
]

const LEGS_B = [
  '..ppppppppppp...',
  '..pppp...pppp...',
  '.ppp.......ppp..',
  'kkkk.......kkkk.',
  'kkkkk......kkkk.',
]

function Frame({ rows, offsetY }: { rows: string[]; offsetY: number }) {
  return (
    <g transform={`translate(0 ${offsetY})`}>
      {rows.flatMap((row, y) =>
        Array.from(row).map((cell, x) => {
          const color = PALETTE[cell]
          if (!color) return null
          return <rect key={`${x}-${y}`} x={x * 4} y={y * 4} width={4} height={4} fill={color} />
        }),
      )}
    </g>
  )
}

export default function PixelCharacter({ svgRef }: { svgRef: Ref<SVGSVGElement> }) {
  return (
    <svg
      ref={svgRef}
      className="char-svg"
      viewBox="0 0 64 88"
      width="64"
      height="88"
      role="img"
      aria-label="Karakter Anwar berjalan ke kanan"
      shapeRendering="crispEdges"
    >
      <g className="walk-frame frame-a">
        <Frame rows={BODY} offsetY={0} />
        <Frame rows={LEGS_A} offsetY={68} />
      </g>
      <g className="walk-frame frame-b">
        <Frame rows={BODY} offsetY={0} />
        <Frame rows={LEGS_B} offsetY={68} />
      </g>
    </svg>
  )
}
