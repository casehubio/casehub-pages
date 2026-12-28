import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import type { PlaybookCatalogEntry } from './types.js';
import './playbook-catalog.js';
import type { PagesPlaybookCatalog } from './playbook-catalog.js';

const ENTRIES: PlaybookCatalogEntry[] = [
  {
    name: 'flash-crash-response', displayName: 'Flash Crash Response',
    description: 'Automated response to flash crash events',
    category: 'operational', triggerType: 'VOICE',
    voiceCommands: ['handle the flash crash', 'execute flash crash protocol'],
    labels: ['critical'], path: 'playbooks/flash-crash-response.yaml',
    hero: { title: 'Flash Crash', subtitle: 'Emergency response', icon: '⚡' },
  },
  {
    name: 'risk-escalation', displayName: 'Risk Escalation',
    description: 'Escalate risk limit breach to desk',
    category: 'operational', triggerType: 'EVENT',
    voiceCommands: [], labels: ['risk'], path: 'playbooks/risk-escalation.yaml',
    status: 'active',
  },
  {
    name: 'strategy-evaluation', displayName: 'Strategy Evaluation Cycle',
    description: 'Scheduled strategy performance evaluation',
    category: 'scheduled', triggerType: 'SCHEDULE',
    voiceCommands: [], labels: ['evaluation'], path: 'playbooks/strategy-eval.yaml',
  },
  {
    name: 'arch-tutorial', displayName: 'Architecture Tutorial',
    description: 'Learn platform architecture',
    category: 'tutorials', triggerType: 'MANUAL',
    voiceCommands: [], labels: ['beginner'], path: 'tutorials/arch.yaml',
  },
];

describe('pages-playbook-catalog', () => {
  let el: PagesPlaybookCatalog;

  beforeEach(async () => {
    el = document.createElement('pages-playbook-catalog') as PagesPlaybookCatalog;
    el.entries = ENTRIES;
    document.body.appendChild(el);
    await el.updateComplete;
  });

  afterEach(() => {
    document.body.removeChild(el);
  });

  it('renders category cards in tiles mode', () => {
    const cards = el.shadowRoot?.querySelectorAll('.category-card');
    expect(cards?.length).toBe(3);
  });

  it('drills into category and shows playbook cards', async () => {
    el.category = 'operational';
    await el.updateComplete;
    const cards = el.shadowRoot?.querySelectorAll('.playbook-card');
    expect(cards?.length).toBe(2);
  });

  it('renders trigger type badges', async () => {
    el.category = 'operational';
    await el.updateComplete;
    const voiceChips = el.shadowRoot?.querySelectorAll('.chip.trigger-voice');
    expect(voiceChips?.length).toBeGreaterThan(0);
    const eventChips = el.shadowRoot?.querySelectorAll('.chip.trigger-event');
    expect(eventChips?.length).toBeGreaterThan(0);
  });

  it('displays voice command examples', async () => {
    el.category = 'operational';
    await el.updateComplete;
    const voiceCommands = el.shadowRoot?.querySelectorAll('.voice-commands');
    expect(voiceCommands?.length).toBe(1);
    expect(voiceCommands?.[0]?.textContent).toContain('handle the flash crash');
  });

  it('filters by search text across name, description, and voice commands', async () => {
    el.category = 'operational';
    await el.updateComplete;

    const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
    input.value = 'flash crash';
    input.dispatchEvent(new Event('input'));
    await el.updateComplete;

    const cards = el.shadowRoot?.querySelectorAll('.playbook-card');
    expect(cards?.length).toBe(1);
  });

  it('filters by trigger type', async () => {
    el.triggerFilter = 'VOICE';
    await el.updateComplete;

    const categories = el.shadowRoot?.querySelectorAll('.category-card');
    expect(categories?.length).toBe(1);
  });

  it('shows status badge for active playbooks', async () => {
    el.category = 'operational';
    await el.updateComplete;
    const statusChips = el.shadowRoot?.querySelectorAll('.chip.status-active');
    expect(statusChips?.length).toBe(1);
  });

  it('renders list mode', async () => {
    el.mode = 'list';
    await el.updateComplete;
    const rows = el.shadowRoot?.querySelectorAll('.playbook-row');
    expect(rows?.length).toBe(4);
  });

  it('fires playbook-select on card click', async () => {
    el.category = 'operational';
    await el.updateComplete;
    const promise = new Promise<string>(resolve => {
      el.addEventListener('playbook-select', (e: Event) => {
        resolve((e as CustomEvent).detail.name);
      });
    });
    const card = el.shadowRoot?.querySelector('.playbook-card') as HTMLElement;
    card?.click();
    const name = await promise;
    expect(['flash-crash-response', 'risk-escalation']).toContain(name);
  });
});
