export type WalkScale = 'sky' | 'galaxy' | 'orbit' | 'world' | 'cell' | 'person';

export const SCALE_LABEL: Record<WalkScale, string> = {
  sky: 'Whole sky',
  galaxy: 'A galaxy',
  orbit: 'A warm orbit',
  world: 'A world remade',
  cell: 'A cell',
  person: 'Someone who can look back',
};

export function scaleForDoor(door: number | 'hall' | 'within'): WalkScale {
  if (door === 'hall') return 'sky';
  if (door === 'within') return 'person';
  if (door <= 3) return 'sky';
  if (door === 4) return 'galaxy';
  if (door === 5) return 'orbit';
  if (door <= 7) return 'world';
  return 'cell';
}

export function soundPlace(door: number | 'hall' | 'within'): string {
  if (door === 'hall') return 'walk-hall';
  if (door === 'within' || door >= 8) return 'walk-cell';
  if (door <= 2) return 'walk-silence';
  if (door <= 4) return 'walk-stars';
  return 'walk-warm';
}
