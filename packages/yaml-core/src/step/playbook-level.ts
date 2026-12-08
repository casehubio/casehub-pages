import { PlaybookCapabilities } from './playbook-capabilities.js';

export interface PlaybookLevel {
  readonly name: string;
  readonly ordinal: number;
  readonly capabilities: ReadonlySet<string>;
}

export interface PlaybookLevelRegistry {
  register(level: PlaybookLevel): void;
  resolve(name: string): PlaybookLevel | undefined;
  resolveByOrdinal(ordinal: number): PlaybookLevel | undefined;
  all(): PlaybookLevel[];
  resolveOrThrow(name: string): PlaybookLevel;
}

function createLevel(name: string, ordinal: number, capabilities: ReadonlySet<string>): PlaybookLevel {
  if (!name || name.trim().length === 0) {
    throw new Error('PlaybookLevel requires a name');
  }
  if (ordinal < 1) {
    throw new Error('PlaybookLevel ordinal must be >= 1');
  }
  return { name, ordinal, capabilities: new Set(capabilities) };
}

export class MapPlaybookLevelRegistry implements PlaybookLevelRegistry {
  private readonly byName = new Map<string, PlaybookLevel>();
  private readonly byOrdinal = new Map<number, PlaybookLevel>();

  constructor() {
    const cumulative = new Set<string>();

    cumulative.add(PlaybookCapabilities.STEPS);
    cumulative.add(PlaybookCapabilities.VARIABLE_RESOLUTION);
    cumulative.add(PlaybookCapabilities.CONTROL_FLOW);
    this.register(createLevel('foundational', 1, new Set(cumulative)));

    cumulative.add(PlaybookCapabilities.DECORATORS);
    this.register(createLevel('basic-patterns', 2, new Set(cumulative)));

    cumulative.add(PlaybookCapabilities.CONCURRENCY);
    cumulative.add(PlaybookCapabilities.MODULES);
    this.register(createLevel('intermediate', 3, new Set(cumulative)));

    cumulative.add(PlaybookCapabilities.ORCHESTRATION);
    cumulative.add(PlaybookCapabilities.CORRELATION);
    cumulative.add(PlaybookCapabilities.STATE_MACHINE);
    this.register(createLevel('advanced', 4, new Set(cumulative)));

    cumulative.add(PlaybookCapabilities.MCP_INVOKE);
    cumulative.add(PlaybookCapabilities.GRAPHQL_INVOKE);
    cumulative.add(PlaybookCapabilities.CODEGEN);
    this.register(createLevel('expert', 5, new Set(cumulative)));
  }

  register(level: PlaybookLevel): void {
    this.byName.set(level.name, level);
    this.byOrdinal.set(level.ordinal, level);
  }

  resolve(name: string): PlaybookLevel | undefined {
    return this.byName.get(name);
  }

  resolveByOrdinal(ordinal: number): PlaybookLevel | undefined {
    return this.byOrdinal.get(ordinal);
  }

  all(): PlaybookLevel[] {
    return [...this.byName.values()].sort((a, b) => a.ordinal - b.ordinal);
  }

  resolveOrThrow(name: string): PlaybookLevel {
    const level = this.resolve(name);
    if (!level) {
      throw new Error(`Unknown playbook level: '${name}'`);
    }
    return level;
  }
}
