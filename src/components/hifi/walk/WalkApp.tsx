'use client';

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { CHAPTER_CONTENT } from '../chapterContent';
import {
  CHAPTER_MODELS,
  modelPosition,
  modelReadout,
  modelValue,
} from '../chapterModels';
import { GoldilocksSlider } from '../GoldilocksSlider';
import { HifiBackdrop } from '../HifiBackdrop';
import { SoundToggle } from '../audio/SoundToggle';
import { STAR_PALETTE } from '../chapters';
import { WALK_DOORS, doorById, doorHref, type WalkDoor } from './doors';
import { WalkTableau } from './WalkTableau';
import {
  canOpenDoor,
  frontierDoor,
  markDoorCrossed,
  readWalkProgress,
  subscribeWalkProgress,
} from './progress';

type WalkAppProps = {
  doorId?: string;
};

const emptySubscribe = () => () => {};

export function WalkApp({ doorId }: WalkAppProps) {
  const router = useRouter();
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const crossedThrough = useSyncExternalStore(
    subscribeWalkProgress,
    () => readWalkProgress().crossedThrough,
    () => 0,
  );
  const door = doorId ? doorById(doorId) : undefined;

  useEffect(() => {
    if (!isClient || !doorId) return;
    if (!door) {
      router.replace('/walk');
      return;
    }
    if (!canOpenDoor(door.n, crossedThrough)) {
      const frontier = WALK_DOORS[frontierDoor(crossedThrough) - 1];
      router.replace(doorHref(frontier));
    }
  }, [isClient, doorId, door, crossedThrough, router]);

  useEffect(() => {
    window.scrollTo?.(0, 0);
  }, [doorId]);

  const starTheme = door ? STAR_PALETTE[door.n - 1] : { color: '#ffffff', brightness: 1 };

  return (
    <div className="hifi walk-shell">
      <HifiBackdrop
        seed={door ? door.n * 17 : 5}
        starColor={starTheme.color}
        starBrightness={starTheme.brightness}
      />
      <nav className="hifi-nav" aria-label="Primary">
        <Link href="/" className="hifi-mark" style={{ textDecoration: 'none' }}>
          <div className="hifi-mark-dot" />
          <span className="hifi-mark-label">Finetuned · Universe</span>
        </Link>
        <div className="hifi-nav-links">
          <Link href="/" className="mono-md" style={{ color: 'var(--ink-soft)', textDecoration: 'none' }}>
            Index
          </Link>
          <Link href="/walk" className="mono-md" style={{ color: 'var(--ink)', textDecoration: 'none' }}>
            Walk
          </Link>
          <SoundToggle />
        </div>
      </nav>

      <main id="main-content" className="walk-main">
        {!isClient ? (
          <p className="walk-loading" role="status">Opening the hall…</p>
        ) : door && canOpenDoor(door.n, crossedThrough) ? (
          <DoorView key={door.id} door={door} crossedThrough={crossedThrough} />
        ) : (
          <HallView crossedThrough={crossedThrough} />
        )}
      </main>
    </div>
  );
}

function HallView({ crossedThrough }: { crossedThrough: number }) {
  const frontier = frontierDoor(crossedThrough);
  const started = crossedThrough > 0;

  return (
    <section className="walk-hall" aria-labelledby="walk-hall-title">
      <p className="mono walk-kicker">Eight doors</p>
      <h1 id="walk-hall-title" className="walk-title">The hall of thresholds</h1>
      <p className="walk-lead">
        This is the story of the 8 thresholds everything had to cross. Walk them in order.
        Each door opens on the few circumstances that carry the wonder, and on why that path was the narrow one.
      </p>
      <div className="walk-hall-actions">
        <Link href={doorHref(WALK_DOORS[started ? Math.min(frontier, 8) - 1 : 0])} className="hifi-btn primary">
          {started ? (crossedThrough >= 8 ? 'Walk the doors again' : 'Continue the walk') : 'Begin at the first door'}
        </Link>
        <Link href="/" className="hifi-btn">Return to the descent</Link>
      </div>
      <ol className="walk-door-list">
        {WALK_DOORS.map((door) => {
          const open = canOpenDoor(door.n, crossedThrough);
          const crossed = door.n <= crossedThrough;
          return (
            <li key={door.id}>
              {open ? (
                <Link href={doorHref(door)} className={`walk-door-card${crossed ? ' is-crossed' : ' is-open'}`}>
                  <span className="mono">{door.id}</span>
                  <strong>{door.title}</strong>
                  <span>{door.question}</span>
                  <span className="mono">{crossed ? 'Crossed' : 'Open'}</span>
                </Link>
              ) : (
                <div className="walk-door-card is-locked" aria-disabled="true">
                  <span className="mono">{door.id}</span>
                  <strong>{door.title}</strong>
                  <span>Cross the door before this one first.</span>
                  <span className="mono">Closed</span>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function DoorView({
  door,
  crossedThrough,
}: {
  door: WalkDoor;
  crossedThrough: number;
}) {
  const router = useRouter();
  const [roomId, setRoomId] = useState<string | null>(null);
  const [showControl, setShowControl] = useState(false);
  const room = door.rooms.find((item) => item.id === roomId) ?? null;
  const chapterIndex = door.n - 1;
  const content = CHAPTER_CONTENT[chapterIndex];
  const model = door.controlChapter == null ? null : CHAPTER_MODELS[door.controlChapter];
  const [value, setValue] = useState(model?.initial ?? 1);

  const alreadyCrossed = door.n <= crossedThrough;
  const nextDoor = door.n < 8 ? WALK_DOORS[door.n] : null;

  const cross = () => {
    markDoorCrossed(door.n);
    if (nextDoor) router.push(doorHref(nextDoor));
    else router.push('/walk');
  };

  const outcome = useMemo(() => (model ? model.outcome(value) : null), [model, value]);

  return (
    <article className="walk-door" aria-labelledby={`walk-door-${door.id}`}>
      <DoorRail current={door.n} crossedThrough={crossedThrough} />

      <p className="walk-before">{door.before}</p>

      <div className="walk-mark">
        <span className="mono-lg">Door {door.id}</span>
        <span className="mono">{door.era}</span>
      </div>
      <h1 id={`walk-door-${door.id}`} className="walk-title">{door.title}</h1>
      <p className="walk-question">{door.question}</p>

      <div className="walk-tableau">
        <WalkTableau door={door.n} />
      </div>

      <ul className="walk-circumstances">
        {door.circumstances.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>

      <p className="walk-ghost">
        <span className="mono">If this had failed</span>
        {door.ghost}
      </p>

      <p className="walk-unlikely">
        <span className="mono">Why this path was unlikely</span>
        {door.unlikely}
      </p>

      <p className="walk-honesty">
        <span className="mono">What kind of claim this is</span>
        {door.honesty}
      </p>

      {model && door.controlChapter != null && (
        <div className="walk-control">
          <button
            type="button"
            className="hifi-btn"
            aria-expanded={showControl}
            onClick={() => setShowControl((open) => !open)}
          >
            {showControl ? 'Hide the optional control' : 'Try the optional control'}
          </button>
          {showControl && (
            <div className="walk-control-body">
              {door.controlNote && <p className="walk-control-note">{door.controlNote}</p>}
              <GoldilocksSlider
                {...content.sliderProps}
                label={content.sliderProps.label}
                value={modelReadout(model, value)}
                unit={model.unit}
                position={modelPosition(model, value)}
                zone={[modelPosition(model, model.band[0]), modelPosition(model, model.band[1])]}
                interactive
                ariaLabel={`${String(content.sliderProps.label)}. ${model.unit}`}
                onPositionChange={(position) => setValue(modelValue(model, position))}
              />
              {outcome && <p className="walk-outcome">{outcome}</p>}
            </div>
          )}
        </div>
      )}

      <section className="walk-rooms" aria-label="Side rooms">
        <p className="mono">Side rooms, if you are curious</p>
        <div className="walk-room-row">
          {door.rooms.map((item) => (
            <button
              key={item.id}
              type="button"
              className="walk-room-btn"
              aria-expanded={roomId === item.id}
              onClick={() => setRoomId((current) => (current === item.id ? null : item.id))}
            >
              {item.title}
            </button>
          ))}
        </div>
        {room && (
          <div className="walk-room-panel" role="region" aria-label={room.title}>
            <h2>{room.title}</h2>
            <p>{room.body}</p>
            <div className="walk-room-actions">
              {room.labHref && (
                <Link href={room.labHref} className="hifi-btn">
                  Open the existing lab
                </Link>
              )}
              <button type="button" className="hifi-btn" onClick={() => setRoomId(null)}>
                Close this room
              </button>
            </div>
          </div>
        )}
      </section>

      <p className="walk-crossing">{door.crossing}</p>

      <div className="walk-cross-row">
        {door.n > 1 && (
          <Link href={doorHref(WALK_DOORS[door.n - 2])} className="hifi-btn">
            Previous door
          </Link>
        )}
        <button type="button" className="hifi-btn primary" onClick={cross}>
          {door.n === 8 ? 'Finish the walk' : alreadyCrossed ? 'Cross again' : 'Cross this door'}
        </button>
      </div>
    </article>
  );
}

function DoorRail({ current, crossedThrough }: { current: number; crossedThrough: number }) {
  return (
    <ol className="walk-rail" aria-label="The eight doors">
      {WALK_DOORS.map((door) => {
        const open = canOpenDoor(door.n, crossedThrough);
        const state = door.n === current ? 'current' : door.n <= crossedThrough ? 'crossed' : open ? 'open' : 'locked';
        return (
          <li key={door.id}>
            {open ? (
              <Link href={doorHref(door)} className={`walk-rail-mark is-${state}`} aria-current={door.n === current ? 'step' : undefined}>
                {door.id}
              </Link>
            ) : (
              <span className={`walk-rail-mark is-${state}`}>{door.id}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
