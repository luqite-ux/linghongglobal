import { PROCESS_STEPS } from '@/lib/site-data'

export function StaticSchematic({ stage, process }: { stage: number; process: number }) {
  const jacket = stage >= 2 && process < 2
  const jacketColor = process === 0 ? '#EA6A1F' : '#D9431F'
  const bent = stage >= 1
  const housing = stage >= 2 && process === 2

  return (
    <svg
      viewBox="0 0 800 520"
      role="img"
      aria-label={`Engineering schematic, step ${stage + 1}: ${PROCESS_STEPS[stage].title}`}
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <ellipse cx="400" cy="440" rx="300" ry="26" fill="#0F172A" opacity="0.07" />
      <rect x="120" y="410" width="560" height="24" rx="3" fill="#ECEAE4" stroke="#E5E5E5" />
      {stage < 3 ? (
        <g>
          <rect x="110" y="90" width="48" height="320" fill="#D9D4C5" stroke="#B9B3A2" />
          <rect x="642" y="90" width="48" height="320" fill="#D9D4C5" stroke="#B9B3A2" />
          <rect x="110" y="60" width="580" height="46" fill="#D9D4C5" stroke="#B9B3A2" />
          <rect x="360" y="106" width="80" height="150" fill="#D9D4C5" stroke="#B9B3A2" />
          <rect x="310" y="256" width="180" height="30" fill="#6B7280" />
        </g>
      ) : (
        <g>
          <rect x="140" y="60" width="26" height="350" fill="#F4F4F2" stroke="#D4D4D4" />
          <rect x="634" y="60" width="26" height="350" fill="#F4F4F2" stroke="#D4D4D4" />
          <rect x="140" y="50" width="520" height="30" fill="#2B2F36" />
          <rect x="392" y="80" width="14" height="260" fill="#F4F4F2" stroke="#D4D4D4" />
          <circle cx="399" cy="344" r="7" fill="#DC2626" />
        </g>
      )}
      {process === 3 ? (
        <g>
          <rect x="250" y="368" width="300" height="16" fill="#A8ADB5" stroke="#6B7280" />
          {stage >= 1 && [290, 340, 450, 500].map((x) => <rect key={x} x={x} y="354" width="10" height="14" fill="#A8ADB5" stroke="#6B7280" />)}
          {stage >= 2 && [262, 528].map((x) => <rect key={x} x={x} y="350" width="12" height="18" fill="#B87333" />)}
        </g>
      ) : (
        <g>
          {housing && <rect x="240" y="378" width="230" height="24" rx="6" fill="#1C1C1F" />}
          {bent ? (
            <path d="M240 392 H450 V300 H530" fill="none" stroke="#B87333" strokeWidth="14" strokeLinejoin="round" />
          ) : (
            <path d="M200 392 H560" fill="none" stroke="#B87333" strokeWidth="14" />
          )}
          {jacket && (
            <path d="M290 392 H450 V320" fill="none" stroke={jacketColor} strokeWidth="26" strokeLinejoin="round" strokeLinecap="round" opacity="0.92" />
          )}
        </g>
      )}
      <text x="400" y="494" textAnchor="middle" fontFamily="var(--font-jetbrains), monospace" fontSize="15" fill="#475569">
        {`0${stage + 1}  ${PROCESS_STEPS[stage].title}`}
      </text>
    </svg>
  )
}
