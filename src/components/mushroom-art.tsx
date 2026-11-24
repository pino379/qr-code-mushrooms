import type { Mushroom } from '@/lib/mushrooms'
import { cn } from '@/lib/utils'

const CAPS: Record<Mushroom['shape'], string> = {
  round: 'M14 58 C14 24 86 24 86 58 C70 64 30 64 14 58 Z',
  cone: 'M24 60 C30 40 42 14 50 10 C58 14 70 40 76 60 C62 65 38 65 24 60 Z',
  flat: 'M6 54 C14 36 86 36 94 54 C76 60 24 60 6 54 Z',
  tall: 'M30 64 C26 40 34 12 50 10 C66 12 74 40 70 64 C60 68 40 68 30 64 Z',
  wavy: 'M12 50 C20 30 80 30 88 50 C82 56 76 50 70 56 C62 50 56 58 50 54 C44 58 38 50 30 56 C24 50 18 56 12 50 Z',
}

const SPOTS: Record<Mushroom['shape'], Array<[number, number, number]>> = {
  round: [
    [34, 40, 5],
    [52, 33, 6],
    [68, 43, 4.5],
    [44, 52, 3.5],
    [60, 54, 3],
  ],
  cone: [
    [44, 30, 3],
    [56, 40, 3.5],
    [40, 50, 3],
    [62, 54, 2.5],
  ],
  flat: [
    [28, 46, 3.5],
    [44, 41, 4],
    [60, 43, 3.5],
    [74, 48, 3],
    [50, 50, 2.5],
  ],
  tall: [
    [42, 24, 3],
    [56, 30, 3.5],
    [44, 42, 3.5],
    [58, 50, 3],
    [46, 58, 2.5],
  ],
  wavy: [],
}

export function MushroomArt({
  mushroom,
  hidden = false,
  className,
}: {
  mushroom: Mushroom
  hidden?: boolean
  className?: string
}) {
  const id = `m${mushroom.number}`
  const stemTop = mushroom.shape === 'flat' ? 56 : 60
  return (
    <svg
      viewBox="0 0 100 100"
      className={cn('overflow-visible', className)}
      role="img"
      aria-label={hidden ? 'Undiscovered mushroom' : mushroom.name}
    >
      <defs>
        <linearGradient id={`${id}-cap`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={hidden ? '#3b4a3f' : mushroom.cap} />
          <stop
            offset="1"
            stopColor={hidden ? '#2c3830' : mushroom.cap}
            stopOpacity={hidden ? 1 : 0.8}
          />
        </linearGradient>
      </defs>
      <ellipse cx="50" cy="93" rx="26" ry="4" fill="#000" opacity="0.18" />
      {/* stem */}
      <path
        d={`M41 ${stemTop} C40 74 38 84 36 92 C44 95 56 95 64 92 C62 84 60 74 59 ${stemTop} Z`}
        fill={hidden ? '#33413a' : mushroom.stem}
      />
      {!hidden && mushroom.shape === 'flat' && (
        <path
          d="M40 70 C46 73 54 73 60 70"
          stroke="#00000022"
          strokeWidth="2"
          fill="none"
        />
      )}
      {/* cap */}
      <path d={CAPS[mushroom.shape]} fill={`url(#${id}-cap)`} />
      {!hidden && (
        <path
          d={CAPS[mushroom.shape]}
          fill="none"
          stroke="#00000026"
          strokeWidth="1.5"
        />
      )}
      {!hidden &&
        mushroom.spots &&
        SPOTS[mushroom.shape].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={mushroom.spots!} />
        ))}
      {hidden && (
        <text
          x="50"
          y={mushroom.shape === 'flat' ? 52 : 50}
          textAnchor="middle"
          fontSize="18"
          fontWeight="700"
          fill="#7f927f"
        >
          ?
        </text>
      )}
    </svg>
  )
}
