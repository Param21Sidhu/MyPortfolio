// Illustrative project covers. Keep the SVGs independent of the project metadata.
export function Probe() {
  return (
    <svg width="252" viewBox="0 0 260 174" fill="none" stroke="#c6fffa">
      <g opacity=".38" strokeDasharray="5 5">
        <path d="M8 23h244M8 145h244M30 8v157M230 8v157" />
        <circle cx="130" cy="86" r="70"/>
        <circle cx="130" cy="86" r="58"/>
      </g>
      <g transform="rotate(-27 130 87)">
        <path d="M5 87h250M55 60V33h126v27M55 39l8-12m110 12 8-12" opacity=".65" />
        <rect x="28" y="78" width="40" height="18" rx="5" fill="#256466" />
        <path d="m53 79 18-18h99v52H71L53 95z" fill="#50b2aa" />
        <path d="M71 61v52m8-52v52m9-52v52M54 86h116" />
        <path d="M97 66h59v8H97z" stroke="none" fill="#c4ffea"/>
        <path d="M97 98h60" stroke="#23696f" strokeWidth="9" />
        <rect x="165" y="56" width="21" height="62" rx="5" fill="#133a44" />
        <path d="M172 58v58m7-58v58" />
        <path d="M186 70h17l16 11h17v12h-17l-16 11h-17z" fill="#9bdbca"/>
        <path d="M186 92h50v-5h-50" fill="#26696b" stroke="none" />
      </g>
    </svg>
  )
}

export function Donation() {
  return (
    <svg width="240" viewBox="0 0 240 172">
      <g transform="rotate(-8 120 86)">
        <rect x="19" y="20" width="183" height="132" rx="13" fill="#fff4f5"/>
        <path stroke="#e74562" strokeWidth="8" d="M49 34v28M35 48h28"/>
        <path stroke="#d6a4b1" strokeWidth="5" d="M79 43h78M79 54h46M36 121h56M36 134h91"/>
        <path d="M33 91h27l8-12 10 22 11-37 11 27h51" fill="none" stroke="#ea4866" strokeWidth="4" strokeLinejoin="round"/>
      </g>
      <path d="M182 49q41 50 41 70a41 41 0 0 1-82 0q0-20 41-70Z" fill="#c3224c" stroke="#ffe5eb" strokeWidth="4"/>
      <text x="182" y="130" fontSize="30" textAnchor="middle" fontWeight="800" fill="white">A+</text>
    </svg>
  )
}

export function Stay() {
  return (
    <svg width="246" viewBox="0 0 246 180">
      <g transform="rotate(-5 123 90)">
        <rect x="18" y="16" width="210" height="150" rx="12" fill="#fff8ed" />
        <rect x="26" y="24" width="194" height="97" rx="8" fill="#f5c17f"/>
        <circle cx="77" cy="67" r="23" fill="#fff0b6"/>
        <path d="M26 99q50-39 99 0L220 65v56H26z" fill="#cf7852"/>
        <path fill="#743f37" d="m26 107 74-9 87-12 33 6v29H26z"/>
        <path fill="#fbe2b6" d="m106 78 29-31 30 31v43h-59z"/>
        <path fill="#a74e39" d="M165 78h37v43h-37z"/>
        <path fill="#693b34" d="m135 43 38 1 33 36h-43z"/>
        <path fill="none" stroke="#452f31" strokeWidth="5" d="m98 83 37-39 34 38"/>
        <path fill="#513334" d="M118 83h11v15h-11zm20 0h15v38h-15zm37 3h17v12h-17z"/>
        <text x="30" y="147" fontSize="14" fontWeight="700" fill="#562f2e">Find your next stay</text>
        <path d="m197 135 12 6-12 6m-16-6h28" fill="none" stroke="#b6593c" strokeWidth="2"/>
      </g>
    </svg>
  )
}

export function Rover() {
  return (
    <svg width="264" viewBox="0 0 264 174" strokeLinejoin="round">
      <ellipse cx="126" cy="146" rx="106" ry="13" fill="#102e36" opacity=".48"/>
      <path d="M67 102h104l31 27H84z" fill="#182736"/>
      <path d="M44 74h163l-23 47H65z" fill="#f6c766"/>
      <path d="M80 48h87l19 29H71z" fill="#d9f7ee" />
      <path d="M119 49V23h25" fill="none" stroke="#d9f7ee" strokeWidth="5"/>
      <rect x="131" y="12" width="45" height="23" rx="6" fill="#ffd771"/>
      <circle cx="164" cy="23" r="7" fill="#344258"/>
      <path d="M89 62h56" stroke="#4c7a75" strokeWidth="7" strokeDasharray="7 5"/>
      <path d="M185 23l40-12m-40 12 40 12m-40-12h40" stroke="#d1fff6" opacity=".7" strokeDasharray="4 4"/>
      <path d="M42 78h160" stroke="#173635" strokeWidth="5"/>
      {[53, 126, 199].map(x => (
        <g key={x}>
          <circle cx={x} cy="119" r="31" fill="#1a2834" stroke="#0e2128" strokeWidth="4" strokeDasharray="7 4"/>
          <circle cx={x} cy="119" r="18" fill="#99cdc3"/>
          <circle cx={x} cy="119" r="10" fill="#365861"/>
        </g>
      ))}
      <path d="M53 119l43-23 30 23 29-23 44 23" fill="none" stroke="#e7fff6" strokeWidth="6" strokeLinecap="round"/>
    </svg>
  )
}
