import { registerPalette } from '../audio/palette';
import { audioDirector } from '../audio/director';
import { soundPlace } from './scale';

registerPalette({
  id: 'walk-hall',
  drone: { notes: ['C1', 'G1'], gain: 0.18 },
  tension: { brightHz: 420, darkHz: 140, detuneCents: 8 },
  cadence: ['C3', 'G3'],
});

registerPalette({
  id: 'walk-silence',
  drone: { notes: ['C1'], gain: 0.015 },
  tension: { brightHz: 180, darkHz: 80, detuneCents: 4 },
  cadence: ['C3'],
});

registerPalette({
  id: 'walk-stars',
  drone: { notes: ['G1', 'D2'], gain: 0.16 },
  tension: { brightHz: 700, darkHz: 180, detuneCents: 10 },
  cadence: ['G3', 'D4'],
});

registerPalette({
  id: 'walk-warm',
  drone: { notes: ['E2', 'B2', 'F#3'], gain: 0.28 },
  tension: { brightHz: 1400, darkHz: 320, detuneCents: 6 },
  cadence: ['E3', 'B3', 'E4'],
});

registerPalette({
  id: 'walk-cell',
  drone: { notes: ['A2', 'E3'], gain: 0.2 },
  tension: { brightHz: 1100, darkHz: 260, detuneCents: 6 },
  cadence: ['A3', 'E4'],
});

/** Changes the room tone only when the visitor has already turned sound on. */
export function setWalkSoundPlace(door: number | 'hall' | 'within') {
  audioDirector.setChapter(soundPlace(door));
}
