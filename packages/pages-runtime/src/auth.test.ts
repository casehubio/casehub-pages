import { describe, it, expect } from 'vitest';
import { isPageAuthGate, resolveLoginPath } from './auth.js';
import type { AuthConfig } from './auth.js';

describe('isPageAuthGate', () => {
  it('returns true for a plain object', () => {
    expect(isPageAuthGate({ required: true })).toBe(true);
  });
  it('returns false for null', () => {
    expect(isPageAuthGate(null)).toBe(false);
  });
  it('returns false for a string', () => {
    expect(isPageAuthGate('string')).toBe(false);
  });
  it('returns false for undefined', () => {
    expect(isPageAuthGate(undefined)).toBe(false);
  });
});

const BASE_AUTH: AuthConfig = { baseUrl: '/api' };

describe('resolveLoginPath', () => {
  it('returns null when props is undefined', () => {
    expect(resolveLoginPath(undefined, BASE_AUTH)).toBeNull();
  });
  it('returns null when props has no auth key', () => {
    expect(resolveLoginPath({ name: 'home' }, BASE_AUTH)).toBeNull();
  });
  it('returns null when auth.required is false', () => {
    expect(resolveLoginPath({ auth: { required: false } }, BASE_AUTH)).toBeNull();
  });
  it('returns null when auth.required is missing', () => {
    expect(resolveLoginPath({ auth: {} }, BASE_AUTH)).toBeNull();
  });
  it('returns loginPage from props.auth when present', () => {
    expect(
      resolveLoginPath(
        { auth: { required: true, loginPage: '/login' } },
        { baseUrl: '/api', loginRedirect: '/fallback' },
      ),
    ).toBe('/login');
  });
  it('falls back to authConfig.loginRedirect when no per-page loginPage', () => {
    expect(
      resolveLoginPath({ auth: { required: true } }, { baseUrl: '/api', loginRedirect: '/fallback' }),
    ).toBe('/fallback');
  });
  it('returns null when required but no login path anywhere', () => {
    expect(resolveLoginPath({ auth: { required: true } }, { baseUrl: '/api' })).toBeNull();
  });
  it('returns loginPage even when authConfig is undefined', () => {
    expect(resolveLoginPath({ auth: { required: true, loginPage: '/login' } }, undefined)).toBe('/login');
  });
});
