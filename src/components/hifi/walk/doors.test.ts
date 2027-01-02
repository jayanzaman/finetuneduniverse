import { describe, expect, it } from 'vitest';
import { WALK_DOORS } from './doors';
import { canOpenDoor, frontierDoor } from './progress';

describe('eight-door walk copy', () => {
  it('keeps the eight existing chapter topics in order', () => {
    expect(WALK_DOORS).toHaveLength(8);
    expect(WALK_DOORS.map((door) => door.title)).toEqual([
      'The Beginning',
      'Quarks to Atoms',
      'First Stars',
      'Black Hole at the Heart',
      'Goldilocks Zone',
      'Chemistry to Codes',
      'Geologic Time',
      'The Code Within',
    ]);
  });

  it('gives every door a plain unlikelihood line and an honesty line', () => {
    for (const door of WALK_DOORS) {
      expect(door.unlikely.length).toBeGreaterThan(40);
      expect(door.honesty.length).toBeGreaterThan(20);
      expect(door.rooms.length).toBeGreaterThan(0);
    }
  });

  it('does not invent a heavier-black-hole orbit claim or a measured UV threshold', () => {
    const galaxy = WALK_DOORS[3];
    const life = WALK_DOORS[5];
    const main = `${galaxy.circumstances.join(' ')} ${galaxy.ghost} ${galaxy.unlikely} ${galaxy.honesty}`;
    expect(main.toLowerCase()).not.toMatch(/twice this large|no planetary orbits/);
    expect(galaxy.honesty).toMatch(/not an established reason/);
    expect(life.honesty).toMatch(/not a measured threshold/);
    expect(life.controlChapter).toBeNull();
    expect(WALK_DOORS[7].honesty).toMatch(/consciousness is not settled/);
    expect(WALK_DOORS[7].honesty).toMatch(/still debated/);
    expect(WALK_DOORS[7].unlikely).toMatch(/does not pick a side|remains argued/);
  });

  it('keeps the later doors closed until the previous door is crossed', () => {
    expect(frontierDoor(0)).toBe(1);
    expect(canOpenDoor(1, 0)).toBe(true);
    expect(canOpenDoor(2, 0)).toBe(false);
    expect(canOpenDoor(2, 1)).toBe(true);
    expect(canOpenDoor(8, 6)).toBe(false);
    expect(canOpenDoor(8, 7)).toBe(true);
  });
});
