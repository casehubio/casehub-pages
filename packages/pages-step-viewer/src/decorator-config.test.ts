import { describe, it, expect } from 'vitest';
import { nothing } from 'lit';
import { getDecoratorConfig, DECORATOR_CONFIG, renderDecorators } from './decorator-config.js';

describe('DECORATOR_CONFIG', () => {
  it('has entries for all 36 DECORATOR_KEYS', () => {
    const expected = [
      'if', 'on-success', 'on-failure', 'forEach', 'loop',
      'retry', 'timeout', 'delay', 'on-error', 'trigger',
      'transform', 'signal', 'publish', 'transition',
      'semaphore', 'barrier', 'quorum',
      'label', 'target', 'actor', 'when', 'speed', 'content', 'await', 'mode', 'mutex', 'wait',
      'from', 'cancel', 'background',
      'simulation',
      'at', 'on-complete', 'resource', 'priority', 'capture',
    ];
    for (const key of expected) {
      expect(DECORATOR_CONFIG[key], `missing config for '${key}'`).toBeDefined();
    }
  });

  it('each entry has icon, bg, fg, and label function', () => {
    for (const [key, cfg] of Object.entries(DECORATOR_CONFIG)) {
      expect(cfg.icon, `${key}.icon`).toBeTruthy();
      expect(cfg.bg, `${key}.bg`).toMatch(/^\d+,\s*\d+,\s*\d+$/);
      expect(cfg.fg, `${key}.fg`).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(typeof cfg.label, `${key}.label`).toBe('function');
    }
  });
});

describe('getDecoratorConfig', () => {
  it('returns config for known decorator', () => {
    const cfg = getDecoratorConfig('retry');
    expect(cfg).toBeDefined();
    expect(cfg!.icon).toBe('↻');
  });

  it('returns undefined for unknown decorator', () => {
    expect(getDecoratorConfig('nonexistent')).toBeUndefined();
  });
});

describe('label functions', () => {
  it('retry formats as "retry: N"', () => {
    expect(DECORATOR_CONFIG.retry!.label(3)).toBe('retry: 3');
  });

  it('timeout formats as "Nms"', () => {
    expect(DECORATOR_CONFIG.timeout!.label(5000)).toBe('5000ms');
  });

  it('forEach handles string value', () => {
    expect(DECORATOR_CONFIG.forEach!.label('items')).toBe('items');
  });

  it('forEach handles object value with item and collection', () => {
    expect(DECORATOR_CONFIG.forEach!.label({ item: 'user', collection: 'users' })).toBe('user in users');
  });

  it('publish formats with arrow prefix', () => {
    expect(DECORATOR_CONFIG.publish!.label('channel')).toBe('→ channel');
  });

  it('from formats with arrow prefix', () => {
    expect(DECORATOR_CONFIG.from!.label('source')).toBe('← source');
  });

  it('background has no-arg label', () => {
    expect(DECORATOR_CONFIG.background!.label(true)).toBe('background');
  });

  it('when passes through value', () => {
    expect(DECORATOR_CONFIG.when!.label('${x} > 5')).toBe('${x} > 5');
  });

  it('if passes through value', () => {
    expect(DECORATOR_CONFIG.if!.label('${done}')).toBe('${done}');
  });

  it('cancel formats as "cancel: value"', () => {
    expect(DECORATOR_CONFIG.cancel!.label('timeout')).toBe('cancel: timeout');
  });

  it('on-success passes through value', () => {
    expect(DECORATOR_CONFIG['on-success']!.label('handler')).toBe('handler');
  });

  it('on-failure passes through value', () => {
    expect(DECORATOR_CONFIG['on-failure']!.label('fallback')).toBe('fallback');
  });

  it('on-error passes through value', () => {
    expect(DECORATOR_CONFIG['on-error']!.label('recover')).toBe('recover');
  });

  it('on-complete passes through value', () => {
    expect(DECORATOR_CONFIG['on-complete']!.label('cleanup')).toBe('cleanup');
  });

  it('loop passes through value', () => {
    expect(DECORATOR_CONFIG.loop!.label('continuous')).toBe('continuous');
  });

  it('delay passes through value', () => {
    expect(DECORATOR_CONFIG.delay!.label('500ms')).toBe('500ms');
  });

  it('wait passes through value', () => {
    expect(DECORATOR_CONFIG.wait!.label('ready')).toBe('ready');
  });

  it('speed passes through value', () => {
    expect(DECORATOR_CONFIG.speed!.label('2x')).toBe('2x');
  });

  it('mutex passes through value', () => {
    expect(DECORATOR_CONFIG.mutex!.label('write-lock')).toBe('write-lock');
  });

  it('semaphore passes through value', () => {
    expect(DECORATOR_CONFIG.semaphore!.label('pool-3')).toBe('pool-3');
  });

  it('barrier passes through value', () => {
    expect(DECORATOR_CONFIG.barrier!.label('sync')).toBe('sync');
  });

  it('quorum passes through value', () => {
    expect(DECORATOR_CONFIG.quorum!.label('majority')).toBe('majority');
  });

  it('transform passes through value', () => {
    expect(DECORATOR_CONFIG.transform!.label('enrich')).toBe('enrich');
  });

  it('capture passes through value', () => {
    expect(DECORATOR_CONFIG.capture!.label('response')).toBe('response');
  });

  it('content passes through value', () => {
    expect(DECORATOR_CONFIG.content!.label('body')).toBe('body');
  });

  it('trigger passes through value', () => {
    expect(DECORATOR_CONFIG.trigger!.label('on-event')).toBe('on-event');
  });

  it('transition passes through value', () => {
    expect(DECORATOR_CONFIG.transition!.label('next')).toBe('next');
  });

  it('signal passes through value', () => {
    expect(DECORATOR_CONFIG.signal!.label('ready')).toBe('ready');
  });

  it('at passes through value', () => {
    expect(DECORATOR_CONFIG.at!.label('09:00')).toBe('09:00');
  });

  it('resource passes through value', () => {
    expect(DECORATOR_CONFIG.resource!.label('db-pool')).toBe('db-pool');
  });

  it('priority passes through value', () => {
    expect(DECORATOR_CONFIG.priority!.label('high')).toBe('high');
  });

  it('simulation passes through value', () => {
    expect(DECORATOR_CONFIG.simulation!.label('monte-carlo')).toBe('monte-carlo');
  });

  it('mode passes through value', () => {
    expect(DECORATOR_CONFIG.mode!.label('strict')).toBe('strict');
  });

  it('label decorator passes through value', () => {
    expect(DECORATOR_CONFIG.label!.label('step-1')).toBe('step-1');
  });

  it('target passes through value', () => {
    expect(DECORATOR_CONFIG.target!.label('endpoint')).toBe('endpoint');
  });

  it('actor passes through value', () => {
    expect(DECORATOR_CONFIG.actor!.label('admin')).toBe('admin');
  });

  it('await passes through value', () => {
    expect(DECORATOR_CONFIG.await!.label('init-done')).toBe('init-done');
  });
});

describe('renderDecorators', () => {
  it('returns nothing for empty decorators', () => {
    expect(renderDecorators({})).toBe(nothing);
  });

  it('returns nothing for undefined', () => {
    expect(renderDecorators(undefined)).toBe(nothing);
  });

  it('returns nothing for decorators with only null values', () => {
    expect(renderDecorators({ retry: null })).toBe(nothing);
  });

  it('skips unknown decorator keys', () => {
    expect(renderDecorators({ unknownThing: 'value' })).toBe(nothing);
  });

  it('produces a badge for every DECORATOR_CONFIG entry', () => {
    const allDecorators: Record<string, unknown> = {};
    for (const key of Object.keys(DECORATOR_CONFIG)) {
      allDecorators[key] = key === 'background' ? true : 'test-value';
    }
    const result = renderDecorators(allDecorators);
    expect(result).not.toBe(nothing);
    const tr = result as { values: unknown[] };
    const badges = tr.values[0] as unknown[];
    expect(badges.length).toBe(Object.keys(DECORATOR_CONFIG).length);
  });
});
