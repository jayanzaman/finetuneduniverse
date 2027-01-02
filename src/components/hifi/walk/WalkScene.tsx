'use client';

type Beat = 'path' | 'almost' | 'held';

export function WalkScene({
  door,
  value,
  failed,
  beat,
}: {
  door: number;
  value: number;
  failed: boolean;
  beat: Beat;
}) {
  const failing = failed || beat === 'almost';
  return (
    <svg
      className={`walk-scene-svg is-${beat}${failing ? ' is-failing' : ''}`}
      viewBox="0 0 640 360"
      role="img"
      aria-hidden="true"
    >
      <rect width="640" height="360" fill="#050512" />
      {door === 1 && <SkyScene value={value} failing={failing} />}
      {door === 2 && <MatterScene failing={failing} />}
      {door === 3 && <StarScene value={value} failing={failing} />}
      {door === 4 && <GalaxyScene failing={failing} />}
      {door === 5 && <OrbitScene value={value} failing={failing} both={beat === 'almost' && !failed} />}
      {door === 6 && <ChemistryScene failing={failing} />}
      {door === 7 && <TimeScene value={value} failing={failing} />}
      {door === 8 && <CodeScene failing={failing} />}
    </svg>
  );
}

function SkyScene({ value, failing }: { value: number; failing: boolean }) {
  const disorder = failing ? 1 : Math.min(1, Math.abs(value - 1) / 3);
  const seeds = [
    { x: 304, y: 142 },
    { x: 336, y: 150 },
    { x: 316, y: 168 },
  ];
  return (
    <g className="walk-sky">
      {Array.from({ length: 70 }).map((_, i) => {
        const col = i % 10;
        const row = Math.floor(i / 10);
        const homeX = 48 + col * 58;
        const homeY = 36 + row * 36;
        const scatterX = ((i * 17) % 29) - 14;
        const scatterY = ((i * 11) % 23) - 11;
        const pull = !failing && disorder < 0.45 ? 0.18 : 0;
        const x = homeX + (homeX < 320 ? 10 : homeX > 320 ? -10 : 0) * pull + (disorder > 0.45 ? scatterX * 2.2 : 0);
        const y = homeY + (homeY < 150 ? 8 : homeY > 150 ? -8 : 0) * pull + (disorder > 0.45 ? scatterY * 2.2 : 0);
        return (
          <circle
            key={i}
            className="walk-mote"
            cx={x}
            cy={y}
            r={failing ? 3.2 : 2.4}
            fill="#cdd4ff"
            opacity={failing ? 0.55 : 0.88}
            style={{
              ['--dx' as string]: `${scatterX * 2.4}px`,
              ['--dy' as string]: `${scatterY * 2.4}px`,
              ['--gx' as string]: `${(320 - homeX) * 0.35}px`,
              ['--gy' as string]: `${(150 - homeY) * 0.35}px`,
            }}
          />
        );
      })}
      {!failing && seeds.map((seed, i) => (
        <circle
          key={`seed-${i}`}
          className="walk-seed"
          cx={seed.x}
          cy={seed.y}
          r="8"
          fill="#6FE4B1"
          style={{
            ['--gx' as string]: `${(i - 1) * 70}px`,
            ['--gy' as string]: `${(1 - i) * 36}px`,
          }}
        />
      ))}
      {!failing && <circle className="walk-gather" cx="320" cy="150" r="42" fill="none" stroke="#6FE4B1" strokeOpacity="0.85" />}
      <text x="320" y="332" textAnchor="middle" fill={failing ? '#E78C5A' : '#ECECF5'} fontSize="18">
        {failing ? 'The sky never gathers' : 'Gravity gathers the first seeds'}
      </text>
    </g>
  );
}

function MatterScene({ failing }: { failing: boolean }) {
  return (
    <g className="walk-matter">
      {Array.from({ length: 8 }).map((_, i) => {
        const x = 56 + i * 70;
        return (
          <g key={i} className="walk-pair" style={{ ['--i' as string]: String(i) }}>
            <circle className="walk-matter-bit" cx={x} cy="132" r="11" fill="#7A7BFF" />
            <circle className="walk-antimatter-bit" cx={x + 18} cy="132" r="11" fill="#E78C5A" />
            {failing && (
              <path d={`M${x - 8} 118 L${x + 28} 148 M${x + 28} 118 L${x - 8} 148`} stroke="#f4f4fb" strokeWidth="2" opacity="0.8" />
            )}
          </g>
        );
      })}
      {!failing && <circle className="walk-leftover" cx="320" cy="214" r="12" fill="#6FE4B1" />}
      {failing && <circle className="walk-leftover-gone" cx="320" cy="214" r="12" fill="none" stroke="#E78C5A" strokeDasharray="4 4" />}
      <text x="320" y="332" textAnchor="middle" fill={failing ? '#E78C5A' : '#ECECF5'} fontSize="18">
        {failing ? 'The pairs cancel, and almost no matter remains' : 'One leftover in a billion remains'}
      </text>
    </g>
  );
}

function StarScene({ value, failing }: { value: number; failing: boolean }) {
  const cold = failing || value < 0.5;
  const heavy = !failing && value >= 0.5;
  return (
    <g className="walk-stars">
      {cold ? (
        <>
          <ellipse className="walk-fog" cx="250" cy="150" rx="150" ry="78" fill="#6f7394" opacity="0.28" />
          <ellipse className="walk-fog" cx="390" cy="168" rx="160" ry="86" fill="#5c6080" opacity="0.26" />
          <ellipse className="walk-fog" cx="320" cy="132" rx="120" ry="64" fill="#8b8eaa" opacity="0.18" />
          <circle cx="320" cy="156" r="26" fill="#4a4d68" />
        </>
      ) : (
        <>
          <ellipse className="walk-fog walk-fog-lift" cx="300" cy="156" rx="150" ry="78" fill="#6f7394" opacity="0.2" />
          {Array.from({ length: 24 }).map((_, i) => (
            <circle key={i} cx={36 + (i % 12) * 52} cy={42 + Math.floor(i / 12) * 28} r="2" fill="#8d8da8" opacity="0.28" />
          ))}
          <circle className="walk-star-core" cx="300" cy="156" r="52" fill="#ffe8cc" />
          <circle cx="300" cy="156" r="74" fill="none" stroke="#E78C5A" strokeOpacity="0.55" />
        </>
      )}
      {heavy && (
        <>
          <circle className="walk-forge" cx="430" cy="108" r="8" fill="#7A7BFF" />
          <circle className="walk-forge" cx="478" cy="156" r="7" fill="#6FE4B1" />
          <circle className="walk-forge" cx="448" cy="206" r="6" fill="#E78C5A" />
          <text x="500" y="250" textAnchor="middle" fill="#d7d7e6" fontSize="13">carbon, oxygen</text>
        </>
      )}
      <text x="320" y="332" textAnchor="middle" fill={cold ? '#E78C5A' : '#ECECF5'} fontSize="18">
        {cold ? 'The fog never lights, and no heavy elements form' : 'A star lights, and heavier elements leave it'}
      </text>
    </g>
  );
}

function GalaxyScene({ failing }: { failing: boolean }) {
  return (
    <g className="walk-galaxy">
      <circle cx="320" cy="168" r="16" fill="#030308" stroke="#E78C5A" />
      {failing ? (
        Array.from({ length: 34 }).map((_, i) => (
          <circle
            key={i}
            className="walk-stray"
            cx={56 + ((i * 73) % 530)}
            cy={42 + ((i * 47) % 230)}
            r="3.2"
            fill="#cdd4ff"
            opacity="0.85"
            style={{ ['--i' as string]: String(i) }}
          />
        ))
      ) : (
        <>
          <ellipse className="walk-disc" cx="320" cy="168" rx="220" ry="64" fill="none" stroke="#7A7BFF" strokeOpacity="0.9" />
          <ellipse cx="320" cy="168" rx="138" ry="38" fill="none" stroke="#cdd4ff" strokeOpacity="0.5" />
          {Array.from({ length: 18 }).map((_, i) => {
            const a = (i / 18) * Math.PI * 2;
            return (
              <circle
                key={i}
                className="walk-orbit-star"
                cx={320 + Math.cos(a) * 176}
                cy={168 + Math.sin(a) * 50}
                r="2.6"
                fill="#ECECF5"
                style={{ ['--i' as string]: String(i) }}
              />
            );
          })}
        </>
      )}
      <text x="320" y="332" textAnchor="middle" fill={failing ? '#E78C5A' : '#ECECF5'} fontSize="18">
        {failing ? 'The galaxy never settles' : 'A disc settles, and orbits can last'}
      </text>
    </g>
  );
}

function OrbitScene({ value, failing, both }: { value: number; failing: boolean; both: boolean }) {
  const distance = value;
  const hot = failing && !both ? distance < 0.95 : !failing && distance < 0.95;
  const cold = failing && !both ? distance > 1.37 : !failing && distance > 1.37;
  const showBoth = failing && (both || (!hot && !cold));
  const reach = failing && !showBoth
    ? (distance < 1 ? 0.78 : 1.55)
    : Math.min(1.7, Math.max(0.62, distance));
  const rx = 78 + reach * 78;
  const ry = 34 + reach * 22;
  const starX = 168;
  const starY = 158;
  const orbitX = starX + rx * 0.42;
  const planetX = orbitX + rx;
  const boilRx = 78 + 0.78 * 78;
  const freezeRx = 78 + 1.55 * 78;
  const boilOrbitX = starX + boilRx * 0.42;
  const freezeOrbitX = starX + freezeRx * 0.42;
  const boilX = boilOrbitX + boilRx;
  const freezeX = freezeOrbitX + freezeRx;
  const fill = hot || (failing && distance < 0.95) ? '#E78C5A' : cold || (failing && distance > 1.37) ? '#d7ecff' : '#3d8fbf';
  const label = showBoth
    ? 'One world boils, and one world freezes'
    : hot || (failing && distance < 0.95)
      ? 'The world boils'
      : cold || (failing && distance > 1.37)
        ? 'The world freezes'
        : 'Water can stay water';
  return (
    <g className="walk-orbit">
      <circle cx={starX} cy={starY} r="30" fill="#ffe8cc" />
      {showBoth ? (
        <>
          <ellipse cx={boilOrbitX} cy={starY} rx={boilRx} ry={34 + 0.78 * 22} fill="none" stroke="#E78C5A" strokeOpacity="0.55" />
          <ellipse cx={freezeOrbitX} cy={starY} rx={freezeRx} ry={34 + 1.55 * 22} fill="none" stroke="#d7ecff" strokeOpacity="0.55" />
          <circle className="walk-boil" cx={boilX} cy={starY} r="16" fill="#E78C5A" />
          <circle className="walk-freeze" cx={freezeX} cy={starY} r="16" fill="#d7ecff" />
          <text x={boilX} y={starY + 52} textAnchor="middle" fill="#E78C5A" fontSize="14">boils</text>
          <text x={Math.min(590, freezeX)} y={starY + 62} textAnchor="middle" fill="#d7ecff" fontSize="14">freezes</text>
        </>
      ) : (
        <>
          <ellipse cx={orbitX} cy={starY} rx={rx} ry={ry} fill="none" stroke="#6FE4B1" strokeOpacity="0.8" />
          <circle
            className="walk-world"
            cx={planetX}
            cy={starY}
            r="16"
            fill={failing ? (distance < 1 ? '#E78C5A' : '#d7ecff') : fill}
          />
        </>
      )}
      <text x="320" y="332" textAnchor="middle" fill={failing || hot || cold ? '#E78C5A' : '#ECECF5'} fontSize="18">
        {label}
      </text>
    </g>
  );
}

function ChemistryScene({ failing }: { failing: boolean }) {
  return (
    <g className="walk-chem">
      <circle className="walk-piece" cx="150" cy="150" r="20" fill="#7A7BFF" />
      <circle className="walk-piece" cx="214" cy="112" r="16" fill="#cdd4ff" />
      <circle className="walk-piece" cx="268" cy="168" r="18" fill="#6FE4B1" opacity={failing ? 0.7 : 1} />
      {!failing && (
        <>
          <path className="walk-copy" d="M172 146 C 240 70, 360 70, 418 140" fill="none" stroke="#6FE4B1" strokeWidth="3" />
          <circle className="walk-copy-piece" cx="430" cy="150" r="20" fill="#7A7BFF" />
          <circle className="walk-copy-piece" cx="492" cy="116" r="16" fill="#cdd4ff" />
          <circle className="walk-copy-piece" cx="546" cy="172" r="18" fill="#6FE4B1" />
        </>
      )}
      {failing && (
        <>
          <path className="walk-copy-break" d="M172 146 C 240 90, 300 120, 340 168" fill="none" stroke="#E78C5A" strokeWidth="2" strokeDasharray="5 7" />
          <circle className="walk-drift" cx="400" cy="214" r="16" fill="#8d90b0" />
          <circle className="walk-drift" cx="486" cy="96" r="14" fill="#8d90b0" />
          <circle className="walk-drift" cx="548" cy="196" r="12" fill="#8d90b0" />
        </>
      )}
      <text x="320" y="332" textAnchor="middle" fill={failing ? '#E78C5A' : '#ECECF5'} fontSize="18">
        {failing ? 'Chemistry never starts copying' : 'A pattern copies itself'}
      </text>
    </g>
  );
}

function TimeScene({ value, failing }: { value: number; failing: boolean }) {
  const late = failing || value > 3;
  return (
    <g className="walk-time">
      <text x="48" y="58" fill="#c8c8dc" fontSize="13">long microbial age</text>
      <text x="470" y="58" fill="#c8c8dc" fontSize="13">bodies</text>
      <rect x="48" y="72" width="544" height="18" rx="9" fill="#1a1a33" />
      <rect className="walk-time-bar" x="48" y="72" width={failing ? 430 : late ? 500 : 330} height="18" rx="9" fill="#7A7BFF" />
      {!failing && <rect className="walk-time-bodies" x="378" y="72" width="150" height="18" fill="#6FE4B1" />}
      <circle className="walk-time-mark" cx={failing ? 478 : 378} cy="81" r="10" fill={failing ? '#E78C5A' : '#6FE4B1'} />
      {!failing && (
        <g className="walk-body">
          <rect x="292" y="168" width="32" height="54" rx="10" fill="#ECECF5" />
          <circle cx="308" cy="154" r="14" fill="#ECECF5" />
        </g>
      )}
      {failing && Array.from({ length: 18 }).map((_, i) => (
        <circle key={i} className="walk-microbe" cx={150 + (i % 9) * 38} cy={168 + Math.floor(i / 9) * 36} r="8" fill="#7A7BFF" opacity="0.9" />
      ))}
      <text x="320" y="332" textAnchor="middle" fill={failing ? '#E78C5A' : '#ECECF5'} fontSize="18">
        {failing ? 'The living world stays microbial' : 'After the long microbial age, bodies appear'}
      </text>
    </g>
  );
}

function CodeScene({ failing }: { failing: boolean }) {
  const letters = [
    { letter: 'A', x: 78, y: 86, rot: -18 },
    { letter: 'C', x: 168, y: 148, rot: 14 },
    { letter: 'G', x: 92, y: 196, rot: 22 },
    { letter: 'T', x: 196, y: 78, rot: -10 },
  ];
  return (
    <g className="walk-code">
      {failing
        ? letters.map((item) => (
            <g key={item.letter} className="walk-letter-loose" transform={`rotate(${item.rot} ${item.x + 29} ${item.y + 36})`}>
              <rect x={item.x} y={item.y} width="58" height="72" rx="8" fill="#0e0e22" stroke="#7A7BFF" />
              <text x={item.x + 29} y={item.y + 46} textAnchor="middle" fill="#ECECF5" fontSize="28">{item.letter}</text>
            </g>
          ))
        : ['A', 'C', 'G', 'T'].map((letter, i) => (
            <g key={letter} className="walk-letter" style={{ ['--i' as string]: String(i) }}>
              <rect x={56 + i * 78} y="92" width="58" height="72" rx="8" fill="#0e0e22" stroke="#7A7BFF" />
              <text x={85 + i * 78} y="138" textAnchor="middle" fill="#ECECF5" fontSize="28">{letter}</text>
            </g>
          ))}
      {!failing && (
        <g className="walk-body">
          <circle cx="500" cy="112" r="20" fill="#ECECF5" />
          <rect x="478" y="136" width="44" height="78" rx="16" fill="#ECECF5" />
        </g>
      )}
      <text x="320" y="332" textAnchor="middle" fill={failing ? '#E78C5A' : '#ECECF5'} fontSize="18">
        {failing ? 'The code does not write a body' : 'Four letters, and a body is written'}
      </text>
    </g>
  );
}
