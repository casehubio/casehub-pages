import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { loadSite } from './site.js';
import type { AuthConfig } from './auth.js';
import type { Component } from '@casehubio/pages-component';

function simplePage(): Component {
  return {
    type: 'page',
    props: { name: 'App' },
    slots: { default: [{ type: 'title', props: { text: 'Hello' } }] },
  };
}

describe('SiteOptions.auth — bridge wiring', () => {
  let target: HTMLDivElement;

  beforeEach(() => {
    target = document.createElement('div');
    document.body.appendChild(target);
  });

  afterEach(() => { target.remove(); });

  it('loadSite accepts auth config without throwing', async () => {
    const auth: AuthConfig = { baseUrl: '/api' };
    const site = await loadSite(target, simplePage(), { auth });
    expect(site).toBeTruthy();
    site.dispose();
  });

  it('dispose() does not throw when auth bridge is active', async () => {
    const auth: AuthConfig = { baseUrl: '/api' };
    const site = await loadSite(target, simplePage(), { auth });
    expect(() => site.dispose()).not.toThrow();
  });

  it('dispose() can be called twice without throwing', async () => {
    const auth: AuthConfig = { baseUrl: '/api' };
    const site = await loadSite(target, simplePage(), { auth });
    site.dispose();
    expect(() => site.dispose()).not.toThrow();
  });
});

describe('SiteOptions.auth — session gating', () => {
  let target: HTMLDivElement;

  beforeEach(() => {
    target = document.createElement('div');
    document.body.appendChild(target);
    sessionStorage.clear();
  });

  afterEach(() => {
    target.remove();
    sessionStorage.clear();
  });

  it('allows navigation to unprotected page without session', async () => {
    const yaml = `
pages:
  - name: home
    components:
      - html: "<p data-page='home'>Home</p>"
  - name: private
    auth:
      required: true
      loginPage: /login
    components:
      - html: "<p data-page='private'>Private</p>"
`;
    const site = await loadSite(target, yaml, {
      auth: { baseUrl: '/api' },
    });
    site.navigate('/home');
    await new Promise(r => setTimeout(r, 0));
    expect(target.innerHTML).toContain('Home');
    site.dispose();
  });

  it('blocks navigation to gated page when no session', async () => {
    const yaml = `
pages:
  - name: home
    components:
      - html: "<p>Home</p>"
  - name: login
    components:
      - html: "<p>Login</p>"
  - name: private
    auth:
      required: true
      loginPage: /login
    components:
      - html: "<p>Private</p>"
`;
    const site = await loadSite(target, yaml, {
      auth: { baseUrl: '/api' },
    });
    site.navigate('/private');
    await new Promise(r => setTimeout(r, 0));
    // Gate fires — navigation to 'private' is blocked (currentPage never becomes 'private')
    expect(site.state.currentPage).not.toBe('private');
    site.dispose();
  });

  it('loads site with loginRedirect configured without throwing', async () => {
    const yaml = `
pages:
  - name: login
    components:
      - html: "<p>Login page</p>"
  - name: private
    auth:
      required: true
    components:
      - html: "<p>Private</p>"
`;
    const site = await loadSite(target, yaml, {
      auth: { baseUrl: '/api', loginRedirect: '/login' },
    });
    expect(site).toBeTruthy();
    site.dispose();
  });
});
