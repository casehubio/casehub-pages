import { describe, it, expect, vi, afterEach } from 'vitest';
import { relativeTime } from './relative-time.js';

describe('relativeTime', () => {
  afterEach(() => vi.restoreAllMocks());

  function freeze(nowMs: number) {
    vi.spyOn(Date, 'now').mockReturnValue(nowMs);
  }

  it('returns "just now" for < 60 seconds ago', () => {
    freeze(1_000_000);
    expect(relativeTime(new Date(1_000_000 - 30_000).toISOString())).toBe('just now');
  });

  it('returns minutes for < 60 minutes ago', () => {
    freeze(1_000_000);
    expect(relativeTime(new Date(1_000_000 - 5 * 60_000).toISOString())).toBe('5m ago');
  });

  it('returns hours for < 24 hours ago', () => {
    freeze(1_000_000);
    expect(relativeTime(new Date(1_000_000 - 3 * 3_600_000).toISOString())).toBe('3h ago');
  });

  it('returns days for >= 24 hours ago', () => {
    freeze(1_000_000);
    expect(relativeTime(new Date(1_000_000 - 2 * 86_400_000).toISOString())).toBe('2d ago');
  });
});
