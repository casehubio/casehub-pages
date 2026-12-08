export const PlaybookCapabilities = {
  // Shared capabilities
  STEPS: 'steps',
  VARIABLE_RESOLUTION: 'variable-resolution',
  DECORATORS: 'decorators',
  CONTROL_FLOW: 'control-flow',
  MODULES: 'modules',
  CONCURRENCY: 'concurrency',
  STATE_MACHINE: 'state-machine',

  // Client-only capabilities
  CHAPTERS: 'chapters',
  SECTIONS: 'sections',
  ARIA: 'aria',
  SPOTLIGHT: 'spotlight',
  TUTORIALS: 'tutorials',

  // Server-only capabilities
  ORCHESTRATION: 'orchestration',
  CORRELATION: 'correlation',
  MCP_INVOKE: 'mcp-invoke',
  GRAPHQL_INVOKE: 'graphql-invoke',
  CODEGEN: 'codegen',

  // Risk-bearing capabilities (excluded from assisted authoring context)
  PROCESS_EXECUTION: 'process-execution',
  RAW_HTTP: 'raw-http',
  EXPRESSION_MVEL: 'expression-mvel',
  ENV_ACCESS: 'env-access',
} as const;

export type PlaybookCapability = typeof PlaybookCapabilities[keyof typeof PlaybookCapabilities];
