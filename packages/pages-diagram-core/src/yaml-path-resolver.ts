import { parseDocument, type Document, type Node as YamlNode } from 'yaml';

export interface SourceRange {
  readonly startLine: number;
  readonly startCol: number;
  readonly endLine: number;
  readonly endCol: number;
  readonly startOffset: number;
  readonly endOffset: number;
}

interface RangeEntry {
  readonly nodeId: string;
  readonly startOffset: number;
  readonly endOffset: number;
}

export class YamlPathResolver {
  private _yaml: string;
  private _yamlPaths: ReadonlyMap<string, readonly (string | number)[]>;
  private _doc: Document | null = null;
  private _rangeIndex: RangeEntry[] = [];

  constructor(yaml: string, yamlPaths: ReadonlyMap<string, readonly (string | number)[]>) {
    this._yaml = yaml;
    this._yamlPaths = yamlPaths;
    this._buildIndex();
  }

  resolveRange(nodeId: string): SourceRange | undefined {
    const path = this._yamlPaths.get(nodeId);
    if (!path || !this._doc) return undefined;

    const node = this._doc.getIn(path, true) as YamlNode | undefined;
    if (!node?.range) return undefined;

    const [start, , end] = node.range;
    return this._offsetsToRange(start, end);
  }

  findNodeAtCursor(line: number, col: number): string | undefined {
    const offset = this._lineColToOffset(line, col);
    if (offset < 0) return undefined;

    let best: RangeEntry | undefined;
    for (const entry of this._rangeIndex) {
      if (offset >= entry.startOffset && offset < entry.endOffset) {
        if (!best || (entry.endOffset - entry.startOffset) < (best.endOffset - best.startOffset)) {
          best = entry;
        }
      }
    }
    return best?.nodeId;
  }

  rebuildIndex(yaml: string, yamlPaths: ReadonlyMap<string, readonly (string | number)[]>): void {
    if (yaml === this._yaml && yamlPaths === this._yamlPaths) return;
    this._yaml = yaml;
    this._yamlPaths = yamlPaths;
    this._buildIndex();
  }

  private _buildIndex(): void {
    try {
      this._doc = parseDocument(this._yaml, { keepSourceTokens: true });
    } catch {
      this._doc = null;
      this._rangeIndex = [];
      return;
    }

    const entries: RangeEntry[] = [];
    for (const [nodeId, path] of this._yamlPaths) {
      const node = this._doc.getIn(path, true) as YamlNode | undefined;
      if (node?.range) {
        const [start, , end] = node.range;
        entries.push({ nodeId, startOffset: start, endOffset: end });
      }
    }
    entries.sort((a, b) => a.startOffset - b.startOffset);
    this._rangeIndex = entries;
  }

  private _offsetsToRange(start: number, end: number): SourceRange {
    let line = 0;
    let lineStart = 0;
    const startResult = { line: 0, col: 0 };
    const endResult = { line: 0, col: 0 };
    let foundStart = false;
    let foundEnd = false;

    for (let i = 0; i <= this._yaml.length; i++) {
      if (!foundStart && i === start) {
        startResult.line = line;
        startResult.col = i - lineStart;
        foundStart = true;
      }
      if (!foundEnd && i === end) {
        endResult.line = line;
        endResult.col = i - lineStart;
        foundEnd = true;
        break;
      }
      if (i < this._yaml.length && this._yaml[i] === '\n') {
        line++;
        lineStart = i + 1;
      }
    }

    return {
      startLine: startResult.line,
      startCol: startResult.col,
      endLine: endResult.line,
      endCol: endResult.col,
      startOffset: start,
      endOffset: end,
    };
  }

  private _lineColToOffset(line: number, col: number): number {
    let currentLine = 0;
    let i = 0;
    while (currentLine < line && i < this._yaml.length) {
      if (this._yaml[i] === '\n') currentLine++;
      i++;
    }
    return i + col;
  }
}
