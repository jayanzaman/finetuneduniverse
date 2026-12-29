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
import { prefersReducedMotion } from '../motion';
import { WALK_DOORS, doorById, doorHref, type WalkDoor } from './doors';
import { WalkTableau } from './WalkTableau';
import { SCALE_LABEL, scaleForDoor } from './scale';
import { setWalkSoundPlace } from './walkSound';
import {
  canOpenDoor,
  frontierDoor,
  markDoorCrossed,
  readWalkProgress,
  subscribeWalkProgress,
} from './progress';

type WalkAppProps = {
  doorId?: string;
  ending?: boolean;
};

const emptySubscribe = () => () => {};

export function WalkApp({ doorId, ending = false }: WalkAppProps) {
  const router = useRouter();
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const crossedThrough = useSyncExternalStore(
    subscribeWalkProgress,
    () => readWalkProgress().crossedThrough,
    () => 0,
  );
  const door = doorId ? doorById(doorId) : undefined;
  const place = ending ? 'within' : door ? door.n : 'hall';

  useEffect(() => {
    if (!isClient) return;
    if (ending && crossedThrough < 8) {
      router.replace('/walk');
      return;
    }
    if (!doorId) return;
    if (!door) {
      router.replace('/walk');
      return;
    }
    if (!canOpenDoor(door.n, crossedThrough)) {
      const frontier = WALK_DOORS[frontierDoor(crossedThrough) - 1];
      router.replace(doorHref(frontier));
    }
  }, [isClient, doorId, door, crossedThrough, router, ending]);

  useEffect(() => {
    window.scrollTo?.(0, 0);
  }, [doorId, ending]);

  useEffect(() => {
    if (!isClient) return;
    setWalkSoundPlace(place);
  }, [isClient, place]);

  const starTheme = door ? STAR_PALETTE[door.n - 1] : { color: '#ffffff', brightness: 1 };
  const scale = scaleForDoor(place);

  return (
    <div className="hifi walk-shell" data-scale={scale}>
      <HifiBackdrop
        seed={door ? door.n * 17 : ending ? 29 : 5}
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
        ) : ending && crossedThrough >= 8 ? (
          <EndingView />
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
      <p className="mono walk-kicker">Eight doors · {SCALE_LABEL.sky}</p>
      <h1 id="walk-hall-title" className="walk-title">The hall of thresholds</h1>
      <p className="walk-lead">
        This is the story of the 8 thresholds everything had to cross. Walk them in order.
        Each door opens on the few circumstances that carry the wonder, and on why that path was the narrow one.
      </p>
      <div className="walk-hall-actions">
        <Link href={doorHref(WALK_DOORS[started ? Math.min(frontier, 8) - 1 : 0])} className="hifi-btn primary">
          {started ? (crossedThrough >= 8 ? 'Walk the doors again' : 'Continue the walk') : 'Begin at the first door'}
        </Link>
        {crossedThrough >= 8 && (
          <Link href="/walk/within" className="hifi-btn">Inside a cell</Link>
        )}
        <Link href="/" className="hifi-btn">Return to the descent</Link>
      </div>
      <HallCorridor crossedThrough={crossedThrough} current={0} />
    </section>
  );
}

function HallCorridor({ crossedThrough, current }: { crossedThrough: number; current: number }) {
  return (
    <ol className="walk-corridor" aria-label="Looking back down the hall">
      {WALK_DOORS.map((door) => {
        const open = canOpenDoor(door.n, crossedThrough);
        const crossed = door.n <= crossedThrough;
        const state = door.n === current ? 'current' : crossed ? 'crossed' : open ? 'open' : 'locked';
        const body = (
          <>
            <span className="walk-corridor-leaf" />
            <span className="mono">{door.id}</span>
            <strong>{door.title}</strong>
            <span className="walk-corridor-state">{state === 'locked' ? 'Closed' : state === 'crossed' ? 'Crossed' : 'Open'}</span>
          </>
        );
        return (
          <li key={door.id} className={`walk-corridor-door is-${state}`}>
            {open ? (
              <Link href={doorHref(door)}>{body}</Link>
            ) : (
              <div aria-disabled="true">
                {body}
                <span className="sr-only">Cross the door before this one first.</span>
              </div>
            )}
          </li>
        );
      })}
    </ol>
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
  const [opening, setOpening] = useState(false);
  const room = door.rooms.find((item) => item.id === roomId) ?? null;
  const chapterIndex = door.n - 1;
  const content = CHAPTER_CONTENT[chapterIndex];
  const model = door.controlChapter == null ? null : CHAPTER_MODELS[door.controlChapter];
  const [value, setValue] = useState(model?.initial ?? 1);
  const failed = model ? value < model.band[0] || value > model.band[1] : false;

  const alreadyCrossed = door.n <= crossedThrough;
  const nextDoor = door.n < 8 ? WALK_DOORS[door.n] : null;
  const scale = scaleForDoor(door.n);

  const goNext = () => {
    if (nextDoor) router.push(doorHref(nextDoor));
    else router.push('/walk/within');
  };

  const cross = () => {
    markDoorCrossed(door.n);
    if (prefersReducedMotion()) {
      goNext();
      return;
    }
    setOpening(true);
    window.setTimeout(() => {
      const panel = document.querySelector('.walk-threshold');
      if (!panel) return;
      const rect = panel.getBoundingClientRect();
      if (rect.bottom > window.innerHeight - 12 || rect.top < 72) {
        panel.scrollIntoView({ block: 'nearest' });
      }
    }, 0);
    window.setTimeout(goNext, 900);
  };

  const outcome = useMemo(() => (model ? model.outcome(value) : null), [model, value]);

  return (
    <article className={`walk-door${opening ? ' is-opening' : ''}`} aria-labelledby={`walk-door-${door.id}`}>
      <DoorRail current={door.n} crossedThrough={crossedThrough} />
      <p className="mono walk-scale">{SCALE_LABEL[scale]}</p>

      <p className="walk-before">{door.before}</p>

      <div className="walk-mark">
        <span className="mono-lg">Door {door.id}</span>
        <span className="mono">{door.era}</span>
      </div>
      <h1 id={`walk-door-${door.id}`} className="walk-title">{door.title}</h1>
      <p className="walk-question">{door.question}</p>

      <div className="walk-tableau">
        <WalkTableau door={door.n} value={value} failed={failed} />
      </div>
      {door.n === 7 && (
        <p className="walk-time-legend">
          <span>Microbial age</span>
          <span>Oxygen</span>
          <span>Later climb</span>
        </p>
      )}

      {door.n === 7 && <DoorSevenTime value={value} />}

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
          <p className="mono">One control, if you want to move the picture</p>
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
          {failed && <p className="walk-takeover">Outside the band, the other outcome takes the picture.</p>}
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
        <Link href="/walk" className="hifi-btn">Look back down the hall</Link>
        <button type="button" className="hifi-btn primary" onClick={cross} disabled={opening}>
          {door.n === 8 ? 'Leave the hall' : alreadyCrossed ? 'Cross again' : 'Cross this door'}
        </button>
      </div>

      {opening && (
        <div className="walk-threshold" role="status">
          <div className="walk-threshold-door" />
          <div className="walk-threshold-copy">
            <p>The door opens.</p>
            <p className="walk-threshold-next">
              {nextDoor ? `Door ${nextDoor.id} is still closed ahead.` : 'The hall ends. A cell is waiting.'}
            </p>
          </div>
        </div>
      )}
    </article>
  );
}

function DoorSevenTime({ value }: { value: number }) {
  const [progress, setProgress] = useState(0);
  const reduced = typeof window !== 'undefined' && prefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      const id = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(id);
    }
    const started = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / 4200);
      setProgress(t);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced]);

  const phase = progress < 0.62 ? 'A long microbial age' : progress < 0.78 ? 'Oxygen arrives' : 'The later climb';

  return (
    <div className="walk-time" aria-label="Time on this planet">
      <p className="mono">{phase}</p>
      <div className="walk-time-track">
        <span className="walk-time-microbes" />
        <span className="walk-time-oxygen" style={{ left: `${(value / 4.6) * 100}%` }} />
        <span className="walk-time-playhead" style={{ width: `${progress * 100}%` }} />
      </div>
      <p>Most of the bar is the long microbial age. Oxygen is a hinge. The later climb is short.</p>
    </div>
  );
}

function EndingView() {
  return (
    <section className="walk-ending" aria-labelledby="walk-ending-title">
      <DoorRail current={8} crossedThrough={8} />
      <p className="mono walk-scale">{SCALE_LABEL.person}</p>
      <h1 id="walk-ending-title" className="walk-title">Inside a cell</h1>
      <p className="walk-lead">
        The hall is behind you. The last scale is not a galaxy. It is a cell, and a four-letter code,
        and someone who can turn around and ask why.
      </p>
      <div className="walk-tableau">
        <WalkTableau door={8} value={150} failed={false} />
      </div>
      <p className="walk-honesty">
        <span className="mono">What remains open</span>
        How a four-letter code gives rise to consciousness is not settled. Why the universe began ordered,
        why any matter survived, and how chemistry began copying itself are still open too.
      </p>
      <p className="walk-crossing">
        Eight thresholds. Fourteen billion years. From a whisper of order in the void to a species that can turn around and ask why.
      </p>
      <div className="walk-cross-row">
        <Link href="/walk" className="hifi-btn">Look back down the hall</Link>
        <Link href="/" className="hifi-btn">Return to the descent</Link>
      </div>
    </section>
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
