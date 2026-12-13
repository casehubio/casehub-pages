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

  it('returns "just now" at 59 seconds', () => {
    freeze(1_000_000);
    expect(relativeTime(new Date(1_000_000 - 59_000).toISOString())).toBe('just now');
  });

  it('returns minutes at exactly 60 seconds', () => {
    freeze(1_000_000);
    expect(relativeTime(new Date(1_000_000 - 60_000).toISOString())).toBe('1m ago');
  });

  it('returns minutes for < 60 minutes ago', () => {
    freeze(1_000_000);
    expect(relativeTime(new Date(1_000_000 - 5 * 60_000).toISOString())).toBe('5m ago');
  });

  it('returns minutes at 59 minutes', () => {
    freeze(1_000_000);
    expect(relativeTime(new Date(1_000_000 - 59 * 60_000).toISOString())).toBe('59m ago');
  });

  it('returns hours at exactly 60 minutes', () => {
    freeze(1_000_000);
    expect(relativeTime(new Date(1_000_000 - 60 * 60_000).toISOString())).toBe('1h ago');
  });

  it('returns hours for < 24 hours ago', () => {
    freeze(1_000_000);
    expect(relativeTime(new Date(1_000_000 - 3 * 3_600_000).toISOString())).toBe('3h ago');
  });

  it('returns hours at 23 hours', () => {
    freeze(1_000_000);
    expect(relativeTime(new Date(1_000_000 - 23 * 3_600_000).toISOString())).toBe('23h ago');
  });

  it('returns days at exactly 24 hours', () => {
    freeze(1_000_000);
    expect(relativeTime(new Date(1_000_000 - 24 * 3_600_000).toISOString())).toBe('1d ago');
  });

  it('returns days for >= 24 hours ago', () => {
    freeze(1_000_000);
    expect(relativeTime(new Date(1_000_000 - 2 * 86_400_000).toISOString())).toBe('2d ago');
  });
});
