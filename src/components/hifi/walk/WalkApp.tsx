'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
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
import { WalkScene } from './WalkScene';
import { SCALE_LABEL, scaleForDoor, scaleLabelForDoor } from './scale';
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

type Beat = 'path' | 'almost' | 'held';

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
  const next = WALK_DOORS[started ? Math.min(frontier, 8) - 1 : 0];

  return (
    <section className="walk-hall" aria-labelledby="walk-hall-title">
      <p className="mono walk-kicker">Eight doors · {SCALE_LABEL.sky}</p>
      <h1 id="walk-hall-title" className="walk-title">The hall of thresholds</h1>
      <p className="walk-lead">
        Stand in the hall and walk it in order. Each door opens on a scene that can go wrong in front of you, and on why that path was the narrow one.
      </p>
      <HallPassage crossedThrough={crossedThrough} current={0} />
      <div className="walk-hall-actions">
        <Link href={doorHref(next)} className="hifi-btn primary">
          {started ? (crossedThrough >= 8 ? 'Walk the doors again' : 'Continue down the hall') : 'Begin at the first door'}
        </Link>
        {crossedThrough >= 8 && (
          <Link href="/walk/within" className="hifi-btn">Look back up the chain</Link>
        )}
        <Link href="/" className="hifi-btn">Return to the descent</Link>
      </div>
    </section>
  );
}

function HallPassage({ crossedThrough, current }: { crossedThrough: number; current: number }) {
  const here =
    crossedThrough >= 8
      ? 'The last door is behind you. The cell is open.'
      : crossedThrough > 0
        ? `You have crossed ${crossedThrough}. The next open door is ahead.`
        : 'You are standing at the entrance. Only the first door is open.';
  return (
    <div className="walk-corridor">
      <div className="walk-corridor-wall is-left" aria-hidden="true" />
      <div className="walk-corridor-wall is-right" aria-hidden="true" />
      <div className="walk-corridor-floor" aria-hidden="true" />
      <p className="mono walk-corridor-here">{here}</p>
    <ol className="walk-passage" aria-label="Looking back down the hall">
      {WALK_DOORS.map((door) => {
        const open = canOpenDoor(door.n, crossedThrough);
        const crossed = door.n <= crossedThrough;
        const state = door.n === current ? 'current' : crossed ? 'crossed' : open ? 'open' : 'locked';
        const depth = current === 0 ? door.n : Math.abs(door.n - current) + 1;
        const body = (
          <>
            <span className="walk-passage-leaf" />
            <span className="mono">{door.id}</span>
            <strong>{door.title}</strong>
            <span className="walk-corridor-state">{state === 'locked' ? 'Closed' : state === 'crossed' ? 'Crossed' : state === 'current' ? 'Here' : 'Open'}</span>
          </>
        );
        return (
          <li
            key={door.id}
            className={`walk-passage-door is-${state}`}
            style={{ ['--depth' as string]: String(depth) }}
          >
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
    </div>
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
  const [beat, setBeat] = useState<Beat>('path');
  const stageRef = useRef<HTMLDivElement>(null);
  const room = door.rooms.find((item) => item.id === roomId) ?? null;
  const chapterIndex = door.n - 1;
  const content = CHAPTER_CONTENT[chapterIndex];
  const model = door.controlChapter == null ? null : CHAPTER_MODELS[door.controlChapter];
  const [value, setValue] = useState(model?.initial ?? 1);
  const failed = model ? value < model.band[0] || value > model.band[1] : false;

  const alreadyCrossed = door.n <= crossedThrough;
  const nextDoor = door.n < 8 ? WALK_DOORS[door.n] : null;

  useEffect(() => {
    if (prefersReducedMotion()) {
      const id = window.requestAnimationFrame(() => setBeat('held'));
      return () => window.cancelAnimationFrame(id);
    }
    const almost = window.setTimeout(() => setBeat('almost'), 1600);
    const held = window.setTimeout(() => setBeat('held'), 3800);
    return () => {
      window.clearTimeout(almost);
      window.clearTimeout(held);
    };
  }, [door.n]);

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
    window.scrollTo?.(0, 0);
    window.setTimeout(goNext, 1100);
  };

  const outcome = useMemo(() => (model ? model.outcome(value) : null), [model, value]);
  const caption = failed || beat === 'almost' ? door.watchFailure : door.circumstances[0];

  return (
    <article className={`walk-door${opening ? ' is-opening' : ''}`} aria-labelledby={`walk-door-${door.id}`}>
      <DoorTrail current={door.n} crossedThrough={crossedThrough} />
      <p className="mono walk-scale">{scaleLabelForDoor(door.n)}</p>
      <p className="walk-before">{door.before}</p>

      <div className="walk-mark">
        <span className="mono-lg">Door {door.id}</span>
        <span className="mono">{door.era}</span>
      </div>
      <h1 id={`walk-door-${door.id}`} className="walk-title">{door.title}</h1>
      <p className="walk-question">{door.question}</p>

      <div className="walk-stage" ref={stageRef}>
        <div className={`walk-stage-door${opening ? ' is-open' : ''}`} aria-hidden="true" />
        <WalkScene door={door.n} value={value} failed={failed && door.n !== 2} beat={beat} />
        <p className="walk-stage-caption" role="status">
          {failed || beat === 'almost' ? 'The failure almost happens' : beat === 'path' ? 'The unlikely path' : 'This path holds'}
          <span>{caption}</span>
        </p>
      </div>

      <div className="walk-watch-row">
        <button
          type="button"
          className="hifi-btn"
          onClick={() => {
            setBeat('path');
            stageRef.current?.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
          }}
        >
          Watch the path
        </button>
        <button
          type="button"
          className="hifi-btn"
          onClick={() => {
            setBeat('almost');
            stageRef.current?.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
          }}
        >
          Watch the failure almost happen
        </button>
      </div>

      <p className="walk-unlikely">
        <span className="mono">Why this path was unlikely</span>
        {door.unlikely}
      </p>
      <p className="walk-honesty">
        <span className="mono">What kind of claim this is</span>
        {door.honesty}
      </p>

      <ul className="walk-circumstances">
        {door.circumstances.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <p className="walk-ghost">
        <span className="mono">If this had failed</span>
        {door.ghost}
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
                <Link href={room.labHref} className="hifi-btn">Open the existing lab</Link>
              )}
              <button type="button" className="hifi-btn" onClick={() => setRoomId(null)}>Close this room</button>
            </div>
          </div>
        )}
      </section>

      <p className="walk-crossing">{door.crossing}</p>

      <div className="walk-cross-row">
        {door.n > 1 && (
          <Link href={doorHref(WALK_DOORS[door.n - 2])} className="hifi-btn">Previous door</Link>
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

function DoorTrail({ current, crossedThrough }: { current: number; crossedThrough: number }) {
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

function EndingView() {
  return (
    <section className="walk-ending" aria-labelledby="walk-ending-title">
      <p className="mono walk-scale">{SCALE_LABEL.person}</p>
      <h1 id="walk-ending-title" className="walk-title">Inside a cell</h1>
      <p className="walk-lead">
        The hall is behind you. Look back up the chain: a cell, a remade world, a warm world, a warm orbit, a galaxy, a first star, the first matter, and the whole sky.
      </p>
      <div className="walk-stage">
        <WalkScene door={8} value={150} failed={false} beat="held" />
      </div>
      <ol className="walk-chain" aria-label="Look back up the chain">
        {[...WALK_DOORS].reverse().map((door) => (
          <li key={door.id}>
            <Link href={doorHref(door)}>
              <span className="mono">{scaleLabelForDoor(door.n)}</span>
              <strong>Door {door.id} · {door.title}</strong>
            </Link>
          </li>
        ))}
      </ol>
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
