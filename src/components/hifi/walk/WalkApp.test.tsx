import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { WalkApp } from './WalkApp';
import { WALK_STORAGE_KEY } from './progress';

const replace = vi.fn();
const push = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({ replace, push }),
}));

vi.mock('next/link', () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  replace.mockReset();
  push.mockReset();
});

describe('WalkApp', () => {
  it('opens the hall and keeps later doors closed on a first visit', async () => {
    render(<WalkApp />);
    expect(await screen.findByRole('heading', { name: /hall of thresholds/i })).toBeTruthy();
    expect(screen.getByRole('link', { name: /begin at the first door/i })).toBeTruthy();
    expect(screen.getAllByText(/cross the door before this one first/i).length).toBeGreaterThan(0);
    expect(screen.getByLabelText(/looking back down the hall/i)).toBeTruthy();
  });

  it('shows the first door unlikelihood and honesty lines', async () => {
    render(<WalkApp doorId="01" />);
    expect(await screen.findByRole('heading', { name: /the beginning/i })).toBeTruthy();
    expect(screen.getByText(/why this path was unlikely/i)).toBeTruthy();
    expect(screen.getByText(/a messy start is the easy one/i)).toBeTruthy();
    expect(screen.getByText(/what kind of claim this is/i)).toBeTruthy();
    expect(screen.getByRole('button', { name: /watch the failure almost happen/i })).toBeTruthy();
    expect(screen.getAllByText(/if this had failed/i).length).toBeGreaterThan(0);
  });

  it('opens and closes a side room without leaving the door', async () => {
    render(<WalkApp doorId="01" />);
    const room = await screen.findByRole('button', { name: /expansion rate/i });
    fireEvent.click(room);
    expect(screen.getByRole('region', { name: /expansion rate/i })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /close this room/i }));
    expect(screen.queryByRole('region', { name: /expansion rate/i })).toBeNull();
    expect(screen.getByRole('heading', { name: /the beginning/i })).toBeTruthy();
  });

  it('sends a locked door back to the frontier', async () => {
    render(<WalkApp doorId="04" />);
    await waitFor(() => expect(replace).toHaveBeenCalledWith('/walk/01'));
  });

  it('lets a returning visitor reopen a crossed door', async () => {
    window.localStorage.setItem(WALK_STORAGE_KEY, JSON.stringify({ crossedThrough: 3 }));
    render(<WalkApp doorId="03" />);
    expect(await screen.findByRole('heading', { name: /first stars/i })).toBeTruthy();
    expect(replace).not.toHaveBeenCalled();
  });

  it('keeps the inward ending closed until every door is crossed', async () => {
    render(<WalkApp ending />);
    await waitFor(() => expect(replace).toHaveBeenCalledWith('/walk'));
  });
});
