export type {
  ParameterType,
  ParsedValue,

  DomainVariableSource,
  ObjectVariableSource,
  YamlModuleParameter,
  YamlModuleOutput,
  YamlModule,
  YamlModuleHeader,
  YamlModuleFile,
  YamlImport,
  IterationGroup,
  ForEachDirective,
  VariableSource,
  DeferredPrefixHandler,
  ExpansionDiagnostic,
  ExpandResult,
} from './types.js';

export {
  parseValue, rawValue, canAcceptType,
  isScalarParam,
  parseParameterType, validateParamValue, parseScalarParam,
  drillOnlySource, drillFields,
  chainSources, parseForEachDirective,
  UnresolvedVariableError,
  nestedSource, forEachContextSource,
} from './types.js';

export { isTruthy } from './truthiness.js';
export { VariableResolver } from './variable-resolver.js';
export { ForEachExpander, commaSplitExpander } from './foreach-expander.js';
export type { ForEachAdapter, Reference, ExpansionResult, IterationValueExpander } from './foreach-expander.js';
export { ParameterValidator, ParameterValidationError } from './parameter-validator.js';
export type { ParameterViolation } from './parameter-validator.js';
export { ModuleExpander } from './module-expander.js';
export type { ExpandedModule, SectionDeserializer, SectionContentRewriter, ExpansionOptions, ModuleBridge, TypedExpandedModule } from './module-expander.js';
export type { ModuleLoader } from './module-loader.js';
export { ModuleNotFoundError, parseModuleFile } from './module-loader.js';
// createFileSystemModuleLoader is Node-only: import it from '@casehubio/yaml-core/node'.
export { ImportExpander } from './import-expander.js';
export { IncludeExpander } from './include-expander.js';
export type { TemplateLoader, IncludeDirective } from './include-expander.js';
export { TypedName, TypedMap, TypedVariables } from './typed-values.js';
export type { TypedSchema, ValueType, TypedEntry } from './typed-values.js';
export { CsvParser } from './csv-parser.js';
export type { CsvDataSource, CsvColumn, CsvColumnType } from './csv-parser.js';
export { matches, valuePattern, structuralPattern, defaultPattern, anyOfPattern } from './match.js';
export type { MatchPattern, ValuePattern, StructuralPattern, AnyOfPattern, DefaultPattern, MatchCase } from './match.js';
export { parsePlaybookFrontMatter, parseTutorialHeaders, validateTutorialHeaders, isBuiltInSchema, isDomainSchema, PLAYBOOK_SCHEMAS } from './playbook.js';
export type { PlaybookFrontMatter, PlaybookDocument, TutorialHeaders } from './playbook.js';
export { createPlaybookSchemaRegistry, domainSchema, PLAYBOOK_CAPABILITIES } from './playbook-schema.js';
export type { PlaybookSchemaDescriptor, PlaybookSchemaRegistry } from './playbook-schema.js';

export { AnnotationParser, AnnotationMap, StepPositionScanner, AnnotationExtractor, DecoratorAnnotationResolver, InjectionResolver } from './annotation/index.js';
export type { ParsedAnnotation, Annotation, StepLineInfo } from './annotation/index.js';

export type { DomainAnnotationHandler, AnnotationContext } from './step/domain-annotation-handler.js';
export { UNKNOWN_ANNOTATION_CONTEXT } from './step/domain-annotation-handler.js';

export { SimulateBlockParser, YamlTestParser, YamlTestDiscovery, YamlTestExecutor, TestCatalog, describeYamlTests } from './test/index.js';
export type { TestFile, TestCase, TestResult, TestSuiteResult } from './test/index.js';

export {
  DescriptiveExpression,
  DefaultExpressionEngineRegistry,
  JqExpressionEngine,
  JsExpressionEngine,
  createExpressionEngineRegistry,
} from './expression/index.js';
export type {
  ExpressionEngine,
  ExpressionEngineRegistry,
  CompiledExpression,
  ExpressionDescription,
  ExpressionContext,
} from './expression/index.js';
