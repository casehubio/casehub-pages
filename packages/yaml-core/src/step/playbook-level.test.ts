import { describe, it, expect } from 'vitest';
import { MapPlaybookLevelRegistry } from './playbook-level.js';
import { PlaybookCapabilities } from './playbook-capabilities.js';

describe('MapPlaybookLevelRegistry', () => {
  it('resolves by name', () => {
    const reg = new MapPlaybookLevelRegistry();
    const level = reg.resolve('foundational');
    expect(level).toBeDefined();
    expect(level!.ordinal).toBe(1);
    expect(level!.capabilities.has(PlaybookCapabilities.STEPS)).toBe(true);
  });

  it('resolves by ordinal', () => {
    const reg = new MapPlaybookLevelRegistry();
    const level = reg.resolveByOrdinal(1);
    expect(level).toBeDefined();
    expect(level!.name).toBe('foundational');
  });

  it('all levels ordered by ordinal', () => {
    const reg = new MapPlaybookLevelRegistry();
    const all = reg.all();
    expect(all).toHaveLength(5);
    expect(all[0].name).toBe('foundational');
    expect(all[1].name).toBe('basic-patterns');
    expect(all[2].name).toBe('intermediate');
    expect(all[3].name).toBe('advanced');
    expect(all[4].name).toBe('expert');
  });

  it('higher levels include lower capabilities', () => {
    const reg = new MapPlaybookLevelRegistry();
    const basic = reg.resolveOrThrow('basic-patterns');
    expect(basic.capabilities.has(PlaybookCapabilities.STEPS)).toBe(true);
    expect(basic.capabilities.has(PlaybookCapabilities.VARIABLE_RESOLUTION)).toBe(true);
    expect(basic.capabilities.has(PlaybookCapabilities.CONTROL_FLOW)).toBe(true);
    expect(basic.capabilities.has(PlaybookCapabilities.DECORATORS)).toBe(true);
  });

  it('intermediate includes concurrency and modules', () => {
    const reg = new MapPlaybookLevelRegistry();
    const intermediate = reg.resolveOrThrow('intermediate');
    expect(intermediate.capabilities.has(PlaybookCapabilities.CONCURRENCY)).toBe(true);
    expect(intermediate.capabilities.has(PlaybookCapabilities.MODULES)).toBe(true);
    expect(intermediate.capabilities.has(PlaybookCapabilities.STEPS)).toBe(true);
  });

  it('advanced includes orchestration', () => {
    const reg = new MapPlaybookLevelRegistry();
    const advanced = reg.resolveOrThrow('advanced');
    expect(advanced.capabilities.has(PlaybookCapabilities.ORCHESTRATION)).toBe(true);
    expect(advanced.capabilities.has(PlaybookCapabilities.CORRELATION)).toBe(true);
    expect(advanced.capabilities.has(PlaybookCapabilities.STATE_MACHINE)).toBe(true);
  });

  it('expert includes all', () => {
    const reg = new MapPlaybookLevelRegistry();
    const expert = reg.resolveOrThrow('expert');
    expect(expert.capabilities.has(PlaybookCapabilities.MCP_INVOKE)).toBe(true);
    expect(expert.capabilities.has(PlaybookCapabilities.GRAPHQL_INVOKE)).toBe(true);
    expect(expert.capabilities.has(PlaybookCapabilities.CODEGEN)).toBe(true);
    expect(expert.capabilities.has(PlaybookCapabilities.STEPS)).toBe(true);
  });

  it('resolveOrThrow on unknown throws', () => {
    const reg = new MapPlaybookLevelRegistry();
    expect(() => reg.resolveOrThrow('nonexistent')).toThrow('nonexistent');
  });

  it('unknown name returns undefined', () => {
    const reg = new MapPlaybookLevelRegistry();
    expect(reg.resolve('nonexistent')).toBeUndefined();
  });

  it('unknown ordinal returns undefined', () => {
    const reg = new MapPlaybookLevelRegistry();
    expect(reg.resolveByOrdinal(99)).toBeUndefined();
  });
});
