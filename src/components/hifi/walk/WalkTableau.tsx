type SceneProps = {
  value: number;
  failed: boolean;
};

/** Working picture, with the failed outcome beside it. Outside the band, the ghost takes over. */
export function WalkTableau({
  door,
  value,
  failed,
}: {
  door: number;
  value: number;
  failed: boolean;
}) {
  return (
    <div className={`walk-scenes${failed ? ' is-failed' : ''}`}>
      <figure className="walk-scene walk-scene-working">
        <Scene door={door} value={value} failed={false} ghost={false} />
        <figcaption>This universe</figcaption>
      </figure>
      <figure className="walk-scene walk-scene-ghost">
        <Scene door={door} value={value} failed ghost />
        <figcaption>If this had failed</figcaption>
      </figure>
    </div>
  );
}

function Scene({
  door,
  value,
  failed,
  ghost,
}: SceneProps & { door: number; ghost: boolean }) {
  return (
    <svg className="walk-tableau-svg" viewBox="0 0 320 140" role="img" aria-hidden="true">
      {door === 1 && <BeginningScene value={value} failed={failed} ghost={ghost} />}
      {door === 2 && <MatterScene value={value} failed={failed} ghost={ghost} />}
      {door === 3 && <StarScene value={value} failed={failed} ghost={ghost} />}
      {door === 4 && <GalaxyScene ghost={ghost} />}
      {door === 5 && <OrbitScene value={value} failed={failed} ghost={ghost} />}
      {door === 6 && <ChemistryScene ghost={ghost} />}
      {door === 7 && <TimeScene value={value} failed={failed} ghost={ghost} />}
      {door === 8 && <CodeScene value={value} ghost={ghost} />}
    </svg>
  );
}

function BeginningScene({ value, failed, ghost }: SceneProps & { ghost: boolean }) {
  const scatter = ghost || failed ? Math.min(1, Math.abs(value - 1) / 4 + (ghost ? 0.8 : 0)) : 0.15;
  return (
    <>
      <rect width="320" height="140" fill={ghost ? '#05050c' : '#07071a'} />
      {Array.from({ length: 48 }).map((_, i) => {
        const x = 18 + (i % 12) * 26 + (scatter > 0.4 ? ((i * 17) % 11) - 5 : 0);
        const y = 22 + Math.floor(i / 12) * 28 + (scatter > 0.4 ? ((i * 9) % 9) - 4 : 0);
        return <circle key={i} cx={x} cy={y} r="1.4" fill="#cdd4ff" opacity={ghost ? 0.5 : 0.55} />;
      })}
      {!ghost && !failed && <circle cx="168" cy="72" r="3.2" fill="#6FE4B1" />}
      {!ghost && !failed && <circle cx="176" cy="68" r="1.6" fill="#ffe8cc" />}
    </>
  );
}

function MatterScene({ value, failed, ghost }: SceneProps & { ghost: boolean }) {
  const unbound = ghost || failed || value < 0.98;
  return (
    <>
      <rect width="320" height="140" fill={ghost ? '#05050c' : '#07071a'} />
      {Array.from({ length: 16 }).map((_, i) => (
        <g key={i} opacity={ghost ? 0.35 : 0.85}>
          <circle cx={unbound ? 24 + i * 18 : 40 + (i % 8) * 28} cy={unbound ? 46 : 52} r="4" fill="#7A7BFF" />
          <circle cx={unbound ? 30 + i * 18 : 48 + (i % 8) * 28} cy={unbound ? 94 : 78} r="4" fill="#E78C5A" />
        </g>
      ))}
      {!ghost && !failed && <circle cx="160" cy="70" r="7" fill="#6FE4B1" />}
    </>
  );
}

function StarScene({ value, failed, ghost }: SceneProps & { ghost: boolean }) {
  const radius = ghost || value < 0.5 ? 10 : Math.min(42, 16 + value * 8);
  const cold = ghost || failed;
  return (
    <>
      <rect width="320" height="140" fill="#07071a" />
      <circle cx="160" cy="70" r={radius} fill={cold ? '#3a3a52' : '#ffe8cc'} />
      {!cold && <circle cx="160" cy="70" r={radius + 16} fill="none" stroke="#E78C5A" strokeOpacity="0.45" />}
      {!cold && <circle cx={160 + radius + 28} cy="70" r="4" fill="#7A7BFF" />}
    </>
  );
}

function GalaxyScene({ ghost }: { ghost: boolean }) {
  return (
    <>
      <rect width="320" height="140" fill="#07071a" />
      {ghost ? (
        <>
          <circle cx="90" cy="48" r="2" fill="#7A7BFF" opacity="0.4" />
          <circle cx="150" cy="80" r="2" fill="#7A7BFF" opacity="0.35" />
          <circle cx="220" cy="60" r="2" fill="#7A7BFF" opacity="0.4" />
          <circle cx="180" cy="100" r="2" fill="#cdd4ff" opacity="0.3" />
        </>
      ) : (
        <>
          <ellipse cx="160" cy="70" rx="110" ry="36" fill="none" stroke="#7A7BFF" strokeOpacity="0.55" />
          <ellipse cx="160" cy="70" rx="72" ry="22" fill="none" stroke="#cdd4ff" strokeOpacity="0.35" />
          <circle cx="160" cy="70" r="10" fill="#030308" stroke="#E78C5A" />
        </>
      )}
    </>
  );
}

function OrbitScene({ value, failed, ghost }: SceneProps & { ghost: boolean }) {
  const distance = ghost ? (failed && value < 1 ? 0.6 : 1.8) : value;
  const x = 78 + Math.min(210, Math.max(28, distance * 110));
  const hot = distance < 0.95;
  const cold = distance > 1.37;
  const fill = hot ? '#E78C5A' : cold ? '#d7ecff' : '#7ec8e8';
  return (
    <>
      <rect width="320" height="140" fill="#07071a" />
      <circle cx="78" cy="70" r="16" fill="#ffe8cc" />
      <circle cx="188" cy="70" r="52" fill="none" stroke="#6FE4B1" strokeOpacity={ghost ? 0.25 : 0.8} />
      <circle cx={x} cy="70" r="6" fill={fill} />
    </>
  );
}

function ChemistryScene({ ghost }: { ghost: boolean }) {
  return (
    <>
      <rect width="320" height="140" fill="#07071a" />
      <circle cx="92" cy="70" r="10" fill="#7A7BFF" opacity={ghost ? 0.4 : 1} />
      <circle cx="124" cy="58" r="8" fill="#cdd4ff" opacity={ghost ? 0.35 : 1} />
      <circle cx="156" cy="74" r="9" fill="#6FE4B1" opacity={ghost ? 0.3 : 1} />
      {!ghost && <path d="M102 68 C 130 40, 170 40, 190 60" fill="none" stroke="#6FE4B1" strokeOpacity="0.7" />}
      {ghost && <circle cx="210" cy="88" r="7" fill="#4a4a60" />}
    </>
  );
}

function TimeScene({ value, failed, ghost }: SceneProps & { ghost: boolean }) {
  const oxygenAt = 24 + Math.max(0, Math.min(1, value / 4.6)) * 272;
  return (
    <>
      <rect width="320" height="140" fill="#07071a" />
      <rect x="16" y="58" width="288" height="10" rx="5" fill="#1a1a33" />
      <rect x="16" y="58" width="160" height="10" rx="5" fill="#7A7BFF" opacity={ghost ? 0.45 : 0.95} />
      <rect x="176" y="58" width="78" height="10" fill="#6FE4B1" opacity={ghost || failed ? 0.35 : 0.9} />
      <circle cx={Math.min(292, Math.max(28, oxygenAt))} cy="63" r="6" fill={failed || ghost ? '#E78C5A' : '#6FE4B1'} />
      <text x="16" y="92" fill="#B9B9CC" fontSize="11">microbial age</text>
      <text x="168" y="42" fill="#6FE4B1" fontSize="11">oxygen</text>
      <text x="236" y="92" fill="#B9B9CC" fontSize="11">later climb</text>
    </>
  );
}

function CodeScene({ value, ghost }: { value: number; ghost: boolean }) {
  const letters = ['A', 'C', 'G', 'T'];
  const shown = ghost ? 2 : Math.max(2, Math.min(4, Math.round(value / 250) + 2));
  return (
    <>
      <rect width="320" height="140" fill="#07071a" />
      {letters.slice(0, shown).map((letter, i) => (
        <g key={letter}>
          <rect x={36 + i * 68} y="42" width="48" height="56" rx="6" fill="#0e0e22" stroke="#7A7BFF" opacity={ghost ? 0.45 : 1} />
          <text x={60 + i * 68} y="78" textAnchor="middle" fill="#ECECF5" fontSize="22">{letter}</text>
        </g>
      ))}
    </>
  );
}
