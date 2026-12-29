/** Small, contained pictures for the walk. The chapter visuals are full-bleed backdrops and do not fit a door card. */
export function WalkTableau({ door }: { door: number }) {
  return (
    <svg className="walk-tableau-svg" viewBox="0 0 320 140" role="img" aria-hidden="true">
      {door === 1 && <BeginningScene />}
      {door === 2 && <MatterScene />}
      {door === 3 && <StarScene />}
      {door === 4 && <GalaxyScene />}
      {door === 5 && <OrbitScene />}
      {door === 6 && <ChemistryScene />}
      {door === 7 && <TimeScene />}
      {door === 8 && <CodeScene />}
    </svg>
  );
}

function BeginningScene() {
  return (
    <>
      <rect width="320" height="140" fill="#07071a" />
      {Array.from({ length: 48 }).map((_, i) => (
        <circle key={i} cx={18 + (i % 12) * 26} cy={22 + Math.floor(i / 12) * 28} r="1.4" fill="#cdd4ff" opacity="0.55" />
      ))}
      <circle cx="168" cy="72" r="3.2" fill="#6FE4B1" />
      <circle cx="176" cy="68" r="1.6" fill="#ffe8cc" />
    </>
  );
}

function MatterScene() {
  return (
    <>
      <rect width="320" height="140" fill="#07071a" />
      {Array.from({ length: 18 }).map((_, i) => (
        <g key={i}>
          <circle cx={28 + i * 15} cy="48" r="4" fill="#7A7BFF" opacity="0.8" />
          <circle cx={28 + i * 15} cy="92" r="4" fill="#E78C5A" opacity="0.8" />
        </g>
      ))}
      <circle cx="160" cy="70" r="7" fill="#6FE4B1" />
    </>
  );
}

function StarScene() {
  return (
    <>
      <rect width="320" height="140" fill="#07071a" />
      <circle cx="160" cy="70" r="28" fill="#ffe8cc" />
      <circle cx="160" cy="70" r="46" fill="none" stroke="#E78C5A" strokeOpacity="0.45" />
      <circle cx="214" cy="70" r="4" fill="#7A7BFF" />
    </>
  );
}

function GalaxyScene() {
  return (
    <>
      <rect width="320" height="140" fill="#07071a" />
      <ellipse cx="160" cy="70" rx="110" ry="36" fill="none" stroke="#7A7BFF" strokeOpacity="0.55" />
      <ellipse cx="160" cy="70" rx="72" ry="22" fill="none" stroke="#cdd4ff" strokeOpacity="0.35" />
      <circle cx="160" cy="70" r="10" fill="#030308" stroke="#E78C5A" />
    </>
  );
}

function OrbitScene() {
  return (
    <>
      <rect width="320" height="140" fill="#07071a" />
      <circle cx="78" cy="70" r="16" fill="#ffe8cc" />
      <circle cx="188" cy="70" r="52" fill="none" stroke="#6FE4B1" strokeOpacity="0.8" />
      <circle cx="188" cy="70" r="78" fill="none" stroke="#7A7BFF" strokeOpacity="0.25" />
      <circle cx="240" cy="70" r="6" fill="#7ec8e8" />
    </>
  );
}

function ChemistryScene() {
  return (
    <>
      <rect width="320" height="140" fill="#07071a" />
      <circle cx="92" cy="70" r="10" fill="#7A7BFF" />
      <circle cx="124" cy="58" r="8" fill="#cdd4ff" />
      <circle cx="156" cy="74" r="9" fill="#6FE4B1" />
      <circle cx="196" cy="62" r="8" fill="#E78C5A" />
      <path d="M102 68 C 130 40, 170 40, 190 60" fill="none" stroke="#6FE4B1" strokeOpacity="0.7" />
    </>
  );
}

function TimeScene() {
  return (
    <>
      <rect width="320" height="140" fill="#07071a" />
      <rect x="24" y="62" width="272" height="8" rx="4" fill="#1a1a33" />
      <rect x="24" y="62" width="168" height="8" rx="4" fill="#7A7BFF" />
      <circle cx="192" cy="66" r="6" fill="#6FE4B1" />
      <text x="24" y="96" fill="#7B7B92" fontSize="10">microbes</text>
      <text x="176" y="48" fill="#6FE4B1" fontSize="10">oxygen</text>
      <text x="248" y="96" fill="#7B7B92" fontSize="10">now</text>
    </>
  );
}

function CodeScene() {
  const letters = ['A', 'C', 'G', 'T'];
  return (
    <>
      <rect width="320" height="140" fill="#07071a" />
      {letters.map((letter, i) => (
        <g key={letter}>
          <rect x={48 + i * 60} y="42" width="44" height="56" rx="6" fill="#0e0e22" stroke="#7A7BFF" />
          <text x={70 + i * 60} y="78" textAnchor="middle" fill="#ECECF5" fontSize="22">{letter}</text>
        </g>
      ))}
    </>
  );
}
