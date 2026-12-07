import { describe, it, expect } from 'vitest';
import { YamlPathResolver } from './yaml-path-resolver.js';

const CASE_YAML = `name: test-case
spec:
  workers:
    - name: ocr-worker
      type: human
      description: OCR processing
    - name: review-worker
      type: ai
      description: Review results
  bindings:
    - name: extract-text
      worker: ocr-worker
  milestones:
    - name: text-extracted
      condition: completed
  goals:
    - name: processingComplete
      milestone: text-extracted
`;

const SWF_YAML = `document:
  dsl: 1.0
  name: test-workflow
do:
  - fetchData:
      call: http
      with:
        method: GET
        endpoint: https://api.example.com
  - processData:
      set:
        result: \${ .fetchData.output }
  - validateResult:
      try:
        - validate:
            call: validate
            with:
              data: \${ .result }
      catch:
        - handleError:
            call: log
            with:
              message: validation failed
`;

describe('YamlPathResolver', () => {
  describe('resolveRange', () => {
    it('resolves a worker node to its YAML source range', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['worker:ocr-worker', ['spec', 'workers', 0]],
        ['worker:review-worker', ['spec', 'workers', 1]],
      ]);
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      const range = resolver.resolveRange('worker:ocr-worker');

      expect(range).toBeDefined();
      expect(range!.startLine).toBeGreaterThanOrEqual(0);
      expect(range!.endLine).toBeGreaterThan(range!.startLine);
      const lines = CASE_YAML.split('\n').slice(range!.startLine, range!.endLine + 1);
      expect(lines.some(l => l.includes('ocr-worker'))).toBe(true);
    });

    it('resolves a binding node', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['binding:extract-text', ['spec', 'bindings', 0]],
      ]);
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      const range = resolver.resolveRange('binding:extract-text');

      expect(range).toBeDefined();
      const lines = CASE_YAML.split('\n').slice(range!.startLine, range!.endLine + 1);
      expect(lines.some(l => l.includes('extract-text'))).toBe(true);
    });

    it('returns undefined for unknown node ID', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>();
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      expect(resolver.resolveRange('unknown')).toBeUndefined();
    });
  });

  describe('findNodeAtCursor', () => {
    it('finds the node when cursor is on its first line', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['worker:ocr-worker', ['spec', 'workers', 0]],
        ['worker:review-worker', ['spec', 'workers', 1]],
      ]);
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      const range = resolver.resolveRange('worker:ocr-worker')!;
      const nodeId = resolver.findNodeAtCursor(range.startLine, range.startCol);
      expect(nodeId).toBe('worker:ocr-worker');
    });

    it('finds the node when cursor is on a property line inside the node', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['worker:ocr-worker', ['spec', 'workers', 0]],
      ]);
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      const range = resolver.resolveRange('worker:ocr-worker')!;
      const nodeId = resolver.findNodeAtCursor(range.startLine + 1, 6);
      expect(nodeId).toBe('worker:ocr-worker');
    });

    it('returns undefined when cursor is outside all node ranges', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['worker:ocr-worker', ['spec', 'workers', 0]],
      ]);
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      expect(resolver.findNodeAtCursor(0, 0)).toBeUndefined();
    });

    it('picks the most specific (smallest) range when ranges overlap', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['outer', ['spec']],
        ['worker:ocr-worker', ['spec', 'workers', 0]],
      ]);
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      const range = resolver.resolveRange('worker:ocr-worker')!;
      const nodeId = resolver.findNodeAtCursor(range.startLine, range.startCol);
      expect(nodeId).toBe('worker:ocr-worker');
    });
  });

  describe('SWF nested paths', () => {
    it('resolves a top-level task', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['swf-fetchData', ['do', 0, 'fetchData']],
      ]);
      const resolver = new YamlPathResolver(SWF_YAML, yamlPaths);
      const range = resolver.resolveRange('swf-fetchData');
      expect(range).toBeDefined();
      const lines = SWF_YAML.split('\n').slice(range!.startLine, range!.endLine + 1);
      expect(lines.some(l => l.includes('http'))).toBe(true);
    });

    it('resolves a nested try task', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['swf-validate', ['do', 2, 'validateResult', 'try', 0, 'validate']],
      ]);
      const resolver = new YamlPathResolver(SWF_YAML, yamlPaths);
      const range = resolver.resolveRange('swf-validate');
      expect(range).toBeDefined();
      const lines = SWF_YAML.split('\n').slice(range!.startLine, range!.endLine + 1);
      expect(lines.some(l => l.includes('validate'))).toBe(true);
    });

    it('finds node at cursor inside a nested try block', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['swf-validateResult', ['do', 2, 'validateResult']],
        ['swf-validate', ['do', 2, 'validateResult', 'try', 0, 'validate']],
      ]);
      const resolver = new YamlPathResolver(SWF_YAML, yamlPaths);
      const range = resolver.resolveRange('swf-validate')!;
      const nodeId = resolver.findNodeAtCursor(range.startLine, range.startCol);
      expect(nodeId).toBe('swf-validate');
    });
  });

  describe('rebuildIndex', () => {
    it('no-ops when yaml and paths are identical references', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['worker:ocr-worker', ['spec', 'workers', 0]],
      ]);
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      const range1 = resolver.resolveRange('worker:ocr-worker');
      resolver.rebuildIndex(CASE_YAML, yamlPaths);
      const range2 = resolver.resolveRange('worker:ocr-worker');
      expect(range1).toEqual(range2);
    });

    it('updates ranges after YAML edit', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['worker:ocr-worker', ['spec', 'workers', 0]],
      ]);
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      const rangeBefore = resolver.resolveRange('worker:ocr-worker')!;

      const modifiedYaml = '# comment\n' + CASE_YAML;
      resolver.rebuildIndex(modifiedYaml, yamlPaths);
      const rangeAfter = resolver.resolveRange('worker:ocr-worker')!;

      expect(rangeAfter.startLine).toBe(rangeBefore.startLine + 1);
    });

    it('handles malformed YAML gracefully', () => {
      const yamlPaths = new Map<string, readonly (string | number)[]>([
        ['worker:ocr-worker', ['spec', 'workers', 0]],
      ]);
      const resolver = new YamlPathResolver(CASE_YAML, yamlPaths);
      resolver.rebuildIndex('{{invalid yaml', yamlPaths);
      expect(resolver.resolveRange('worker:ocr-worker')).toBeUndefined();
      expect(resolver.findNodeAtCursor(0, 0)).toBeUndefined();
    });
  });
});
