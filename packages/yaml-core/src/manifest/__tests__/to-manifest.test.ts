import { describe, it, expect } from 'vitest';
import { toManifest, parametersToSchema } from '../to-manifest.js';
import { PluginManifestSchema } from '../schema.js';
import type { Definition, Parameter } from '../../step/types.js';
import type { ParameterType } from '../../types.js';

function def(overrides: Partial<Definition> = {}): Definition {
  return {
    name: 'rest-call',
    inputs: {},
    outputs: {},
    ...overrides,
  };
}

function param(overrides: Partial<Parameter> = {}): Parameter {
  return { type: 'STRING', required: true, ...overrides };
}

describe('toManifest', () => {
  describe('fully populated definition', () => {
    it('produces correct manifest with all fields mapped', () => {
      const d = def({
        name: 'rest-call',
        description: 'Make an HTTP request',
        inputs: {
          url: param({ type: 'STRING', description: 'Target URL' }),
          timeout: param({ type: 'INTEGER', required: false }),
        },
        outputs: {
          body: param({ type: 'STRING', description: 'Response body' }),
        },
        capability: 'http',
        domain: 'networking',
        invoke: { kind: 'rest', method: 'POST', url: 'http://example.com', headers: {}, body: {} },
        portability: 'universal',
      });
      const m = toManifest(d);
      expect(m.identity).toEqual({ name: 'rest-call', version: '0', coordinates: null });
      expect(m.discoverability.description).toBe('Make an HTTP request');
      expect(m.discoverability.inputSchema).toEqual({
        type: 'object',
        properties: {
          url: { type: 'string', description: 'Target URL' },
          timeout: { type: 'integer' },
        },
      });
      expect(m.discoverability.outputSchema).toEqual({
        type: 'object',
        properties: { body: { type: 'string', description: 'Response body' } },
      });
      expect(m.discoverability.tags).toEqual(['capability:http', 'domain:networking']);
      expect(m.discoverability.intentPatterns).toEqual([]);
      expect(m.capabilities.provides).toEqual([
        { namespace: 'step.primitive', name: 'rest-call', constraint: null },
      ]);
      expect(m.capabilities.requires).toEqual([]);
      expect(m.content).toEqual({ mode: 'REFERENCED', format: 'java-plugin', location: null });
      expect(m.lifecycle).toEqual({ status: 'ACTIVE', supersededBy: null });
    });
  });

  describe('minimal definition', () => {
    it('produces valid manifest from name-only definition', () => {
      const m = toManifest(def({ name: 'set-variable' }));
      expect(m.identity.name).toBe('set-variable');
      expect(m.identity.version).toBe('0');
      expect(m.identity.coordinates).toBeNull();
      expect(m.discoverability.description).toBeNull();
      expect(m.discoverability.inputSchema).toBeNull();
      expect(m.discoverability.outputSchema).toBeNull();
      expect(m.discoverability.tags).toEqual([]);
      expect(m.capabilities.provides).toEqual([
        { namespace: 'step.primitive', name: 'set-variable', constraint: null },
      ]);
      expect(PluginManifestSchema.parse(m)).toEqual(m);
    });
  });

  describe('identity mapping', () => {
    it('sets name from definition name', () => {
      expect(toManifest(def({ name: 'agent-invoke' })).identity.name).toBe('agent-invoke');
    });

    it('sets version to sentinel "0"', () => {
      expect(toManifest(def()).identity.version).toBe('0');
    });

    it('sets coordinates to null', () => {
      expect(toManifest(def()).identity.coordinates).toBeNull();
    });
  });

  describe('discoverability mapping', () => {
    it('sets description from definition', () => {
      expect(toManifest(def({ description: 'A step' })).discoverability.description).toBe('A step');
    });

    it('sets description to null when absent', () => {
      expect(toManifest(def()).discoverability.description).toBeNull();
    });

    it('converts inputs to JSON Schema', () => {
      const m = toManifest(def({ inputs: { x: param({ type: 'STRING' }) } }));
      expect(m.discoverability.inputSchema).toEqual({
        type: 'object',
        properties: { x: { type: 'string' } },
      });
    });

    it('sets inputSchema to null when inputs are empty', () => {
      expect(toManifest(def({ inputs: {} })).discoverability.inputSchema).toBeNull();
    });

    it('converts outputs to JSON Schema', () => {
      const m = toManifest(def({ outputs: { y: param({ type: 'BOOLEAN', description: 'Flag' }) } }));
      expect(m.discoverability.outputSchema).toEqual({
        type: 'object',
        properties: { y: { type: 'boolean', description: 'Flag' } },
      });
    });

    it('sets outputSchema to null when outputs are empty', () => {
      expect(toManifest(def({ outputs: {} })).discoverability.outputSchema).toBeNull();
    });
  });

  describe('tag construction', () => {
    it('adds capability tag when present', () => {
      const m = toManifest(def({ capability: 'http' }));
      expect(m.discoverability.tags).toContain('capability:http');
    });

    it('adds domain tag when present', () => {
      const m = toManifest(def({ domain: 'networking' }));
      expect(m.discoverability.tags).toContain('domain:networking');
    });

    it('produces two tags when both present', () => {
      const m = toManifest(def({ capability: 'http', domain: 'networking' }));
      expect(m.discoverability.tags).toEqual(['capability:http', 'domain:networking']);
    });

    it('produces empty tags when neither present', () => {
      expect(toManifest(def()).discoverability.tags).toEqual([]);
    });
  });

  describe('capabilities mapping', () => {
    it('sets provides with step.primitive namespace', () => {
      const m = toManifest(def({ name: 'log-message' }));
      expect(m.capabilities.provides).toEqual([
        { namespace: 'step.primitive', name: 'log-message', constraint: null },
      ]);
    });

    it('sets requires to empty array', () => {
      expect(toManifest(def()).capabilities.requires).toEqual([]);
    });
  });

  describe('content and lifecycle defaults', () => {
    it('sets content mode to REFERENCED', () => {
      expect(toManifest(def()).content.mode).toBe('REFERENCED');
    });

    it('sets content format to java-plugin', () => {
      expect(toManifest(def()).content.format).toBe('java-plugin');
    });

    it('sets lifecycle status to ACTIVE', () => {
      expect(toManifest(def()).lifecycle.status).toBe('ACTIVE');
    });

    it('sets supersededBy to null', () => {
      expect(toManifest(def()).lifecycle.supersededBy).toBeNull();
    });
  });

  describe('validation', () => {
    it('output passes PluginManifestSchema validation', () => {
      const full = def({
        name: 'agent-invoke',
        description: 'Invoke an agent',
        inputs: { prompt: param({ type: 'STRING' }) },
        outputs: { response: param({ type: 'STRING' }) },
        capability: 'ai',
        domain: 'agents',
      });
      const m = toManifest(full);
      expect(() => PluginManifestSchema.parse(m)).not.toThrow();
    });
  });

  describe('unmapped fields do not leak', () => {
    it('invoke binding does not appear in manifest', () => {
      const m = toManifest(def({ invoke: { kind: 'rest', method: 'GET', url: 'http://x', headers: {}, body: {} } }));
      expect(JSON.stringify(m)).not.toContain('"http://x"');
    });

    it('portability does not appear in manifest', () => {
      const m = toManifest(def({ portability: 'universal' }));
      expect(JSON.stringify(m)).not.toContain('"universal"');
    });
  });
});

describe('parametersToSchema', () => {
  it('returns null for null input', () => {
    expect(parametersToSchema(null as unknown as Record<string, Parameter>)).toBeNull();
  });

  it('returns null for undefined input', () => {
    expect(parametersToSchema(undefined as unknown as Record<string, Parameter>)).toBeNull();
  });

  it('returns null for empty object', () => {
    expect(parametersToSchema({})).toBeNull();
  });

  it('wraps single parameter as JSON Schema object', () => {
    expect(parametersToSchema({ x: param({ type: 'STRING' }) })).toEqual({
      type: 'object',
      properties: { x: { type: 'string' } },
    });
  });

  it('maps each ParameterType to correct JSON Schema type', () => {
    const mapping: Array<[ParameterType, string]> = [
      ['STRING', 'string'],
      ['INTEGER', 'integer'],
      ['NUMBER', 'number'],
      ['BOOLEAN', 'boolean'],
      ['ARRAY', 'array'],
      ['OBJECT', 'object'],
      ['EXPRESSION', 'string'],
    ];
    for (const [paramType, schemaType] of mapping) {
      const result = parametersToSchema({ p: param({ type: paramType }) });
      expect(result!.properties).toHaveProperty('p');
      expect((result!.properties as Record<string, { type: string }>).p.type).toBe(schemaType);
    }
  });

  it('includes description when present', () => {
    const result = parametersToSchema({ x: param({ description: 'A value' }) });
    expect((result!.properties as Record<string, { description?: string }>).x.description).toBe('A value');
  });

  it('omits description when absent', () => {
    const result = parametersToSchema({ x: param() });
    expect((result!.properties as Record<string, { description?: string }>).x).not.toHaveProperty('description');
  });

  it('handles multiple parameters with different types', () => {
    const result = parametersToSchema({
      name: param({ type: 'STRING', description: 'Name' }),
      count: param({ type: 'INTEGER' }),
      active: param({ type: 'BOOLEAN' }),
    });
    expect(Object.keys(result!.properties as object)).toEqual(['name', 'count', 'active']);
  });
});
