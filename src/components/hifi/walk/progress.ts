export const WALK_STORAGE_KEY = 'ftu-eight-door-walk';

export type WalkProgress = {
  crossedThrough: number;
};

const listeners = new Set<() => void>();

export function subscribeWalkProgress(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function emitWalkProgress() {
  listeners.forEach((listener) => listener());
}

const clampDoor = (value: number) => Math.max(0, Math.min(8, value));

export function readWalkProgress(): WalkProgress {
  if (typeof window === 'undefined') return { crossedThrough: 0 };
  try {
    const raw = window.localStorage.getItem(WALK_STORAGE_KEY);
    if (!raw) return { crossedThrough: 0 };
    const parsed = JSON.parse(raw) as Partial<WalkProgress>;
    const crossed = typeof parsed.crossedThrough === 'number' ? parsed.crossedThrough : 0;
    return { crossedThrough: clampDoor(Math.trunc(crossed)) };
  } catch {
    return { crossedThrough: 0 };
  }
}

export function writeWalkProgress(progress: WalkProgress) {
  window.localStorage.setItem(
    WALK_STORAGE_KEY,
    JSON.stringify({ crossedThrough: clampDoor(progress.crossedThrough) }),
  );
  emitWalkProgress();
}

/** Highest door a visitor may open. Door 1 is always available. */
export function frontierDoor(crossedThrough: number): number {
  return Math.min(8, clampDoor(crossedThrough) + 1);
}

export function canOpenDoor(door: number, crossedThrough: number): boolean {
  return door >= 1 && door <= frontierDoor(crossedThrough);
}

export function markDoorCrossed(door: number): WalkProgress {
  const current = readWalkProgress();
  const next = {
    crossedThrough: Math.max(current.crossedThrough, clampDoor(door)),
  };
  writeWalkProgress(next);
  return next;
}
