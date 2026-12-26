import { projectBySlug } from './projects';
import { dotnet } from './walkthrough/dotnet';
import { java } from './walkthrough/java';
import { php } from './walkthrough/php';

export type WalkthroughLanguageId =
  'typescript' | 'python' | 'rust' | 'ruby' | 'go' | 'zig' | 'dotnet' | 'java' | 'php';

export interface LibraryWalkthrough {
  language: WalkthroughLanguage;
  ingestion: LanguageIngestionContent;
  resolution: LanguageResolutionContent;
  rules: LanguageRuleExamples;
  cycle: LanguageCycleCode;
  test: LanguageTestBoundary;
}

export interface WalkthroughLanguage {
  id: WalkthroughLanguageId;
  label: string;
  shortLabel: string;
  libraryName: string;
  shikiLang: string;
  accent: string;
  projectSlug: string;
  typingModel: 'Static' | 'Dynamic';
  discoveryAnchor: string;
  parserEngine: string;
  testRunner: string;
}

export interface WalkthroughChapter {
  id: string;
  number: string;
  label: string;
}

export interface EcosystemComparisonRow {
  ecosystem: string;
  typingAndRuntime: string;
  discoveryBoundary: string;
  syntaxAndModel: string;
  frameworkReality: string;
}

export interface StageStep {
  number: string;
  title: string;
  plain: string;
  technical: string;
}

export interface LanguageIngestionContent {
  headline: string;
  plainSummary: string;
  steps: StageStep[];
  filename: string;
  codeCaption: string;
  code: string;
  limitationTitle: string;
  limitationCopy: string;
}

export interface ResolutionStoryCard {
  stage: string;
  token: string;
  summary: string;
}

export interface LanguageResolutionContent {
  headline: string;
  plainSummary: string;
  story: ResolutionStoryCard[];
  edgeShapeNote: string;
  filename: string;
  codeCaption: string;
  code: string;
}

export interface LanguageRuleExamples {
  boundaryLanguage?: string;
  cycleLanguage?: string;
  boundaryTitle: string;
  boundaryFilename: string;
  boundaryCode: string;
  cycleTitle: string;
  cycleFilename: string;
  cycleCode: string;
  evaluationCaption: string;
  evaluationFilename: string;
  evaluationCode: string;
  emptyGuardNote: string;
}

export interface LanguageCycleCode {
  headline: string;
  note: string;
  filename: string;
  code: string;
}

export interface LanguageTestBoundary {
  runnerSummary: string;
  filename: string;
  code: string;
  sampleFailure: string;
}

export interface TarjanSimulationStep {
  step: number;
  phase: string;
  title: string;
  plain: string;
  technical: string;
  stack: string[];
  activeNodes: string[];
  sccNodes: string[];
  prunedNodes: string[];
  highlightEdges: string[];
  cycleEdges: string[];
  indices: Record<string, string>;
}

export interface TraceLogLine {
  level: 'info' | 'debug' | 'warn';
  text: string;
}

export const walkthroughLanguages: WalkthroughLanguage[] = [
  {
    id: 'typescript',
    label: 'TypeScript',
    shortLabel: 'TS',
    libraryName: 'ArchUnitTS',
    shikiLang: 'typescript',
    accent: '#86e3ff',
    projectSlug: 'typescript',
    typingModel: 'Static',
    discoveryAnchor: 'tsconfig.json & project references',
    parserEngine: 'TypeScript Compiler API (ts.createProgram)',
    testRunner: 'Jest, Vitest, Jasmine, or check()',
  },
  {
    id: 'python',
    label: 'Python',
    shortLabel: 'PY',
    libraryName: 'ArchUnitPython',
    shikiLang: 'python',
    accent: '#ffd66b',
    projectSlug: 'python',
    typingModel: 'Dynamic',
    discoveryAnchor: 'Directory root, os.walk & .archignore',
    parserEngine: 'Standard library ast.parse()',
    testRunner: 'pytest, unittest, or assert_passes()',
  },
  {
    id: 'rust',
    label: 'Rust',
    shortLabel: 'RS',
    libraryName: 'ArchUnitRust',
    shikiLang: 'rust',
    accent: '#ffc29a',
    projectSlug: 'rust',
    typingModel: 'Static',
    discoveryAnchor: 'Cargo.toml & cargo metadata',
    parserEngine: 'syn syntax parser & module tree',
    testRunner: 'cargo test & assert_passes!()',
  },
  {
    id: 'ruby',
    label: 'Ruby',
    shortLabel: 'RB',
    libraryName: 'ArchUnitRuby',
    shikiLang: 'ruby',
    accent: '#ff8b8b',
    projectSlug: 'ruby',
    typingModel: 'Dynamic',
    discoveryAnchor: 'Project root, .gemspec & load paths',
    parserEngine: 'Ruby 3.3+ Prism parser (Prism.parse)',
    testRunner: 'RSpec, Minitest, or assert_passes()',
  },
  {
    id: 'go',
    label: 'Go',
    shortLabel: 'GO',
    libraryName: 'ArchUnitGo',
    shikiLang: 'go',
    accent: '#72d8e8',
    projectSlug: 'go',
    typingModel: 'Static',
    discoveryAnchor: 'go.mod & golang.org/x/tools/go/packages',
    parserEngine: 'go/parser (ImportsOnly header mode)',
    testRunner: 'go test & archunit.AssertPasses()',
  },
  {
    id: 'zig',
    label: 'Zig',
    shortLabel: 'ZG',
    libraryName: 'ArchUnitZig',
    shikiLang: 'zig',
    accent: '#ffcf73',
    projectSlug: 'zig',
    typingModel: 'Static',
    discoveryAnchor: 'build.zig.zon, workspaces & .archignore',
    parserEngine: 'Standard library std.zig.Ast.parse()',
    testRunner: 'zig build test & archunit.expectPasses()',
  },
  dotnet.language,
  java.language,
  php.language,
];

export const walkthroughLanguageById = Object.fromEntries(
  walkthroughLanguages.map((lang) => [lang.id, lang]),
) as Record<WalkthroughLanguageId, WalkthroughLanguage>;

export const walkthroughChapters: WalkthroughChapter[] = [
  { id: 'core-idea', number: '01', label: 'The graph model' },
  { id: 'cross-language', number: '02', label: 'Why it is hard' },
  { id: 'ingest-parse', number: '03', label: 'Ingest & parse' },
  { id: 'resolve-graph', number: '04', label: 'Resolve & graph' },
  { id: 'rules-evaluate', number: '05', label: 'Rules & evaluation' },
  { id: 'cycle-detection', number: '06', label: 'Cycle algorithms' },
  { id: 'test-feedback', number: '07', label: 'Test boundary' },
  { id: 'deep-dives', number: '08', label: 'Deep dives' },
];

export const ecosystemComparison: EcosystemComparisonRow[] = [
  {
    ecosystem: 'TypeScript & JS',
    typingAndRuntime: 'Gradually typed, transpiled to JS',
    discoveryBoundary: 'tsconfig.json + projectReferences + Nx graphs',
    syntaxAndModel: 'Compiler API AST + multi-context ts.resolveModuleName()',
    frameworkReality: 'React, Angular, NestJS, Express, and Nx monorepos with path aliases',
  },
  {
    ecosystem: 'Python',
    typingAndRuntime: 'Dynamic scripting, optional type hints',
    discoveryBoundary: 'Filesystem root + .archignore + pruned os.walk()',
    syntaxAndModel: 'stdlib ast.parse() catching nested, conditional, and TYPE_CHECKING imports',
    frameworkReality: 'Django, FastAPI, namespace packages, and dynamic importlib calls',
  },
  {
    ecosystem: 'Ruby',
    typingAndRuntime: 'Dynamic OOP, open classes & conventions',
    discoveryBoundary: 'Project root + .gemspec + configurable load_paths',
    syntaxAndModel: 'Prism.parse() + $LOAD_PATH.resolve_feature_path without executing code',
    frameworkReality:
      'Ruby on Rails app/ directories, gems, Sidekiq workers, and modular monoliths',
  },
  {
    ecosystem: 'Rust',
    typingAndRuntime: 'Statically typed, compiled via Cargo',
    discoveryBoundary: 'Cargo.toml + cargo metadata workspace targets',
    syntaxAndModel: 'syn AST + module tree resolving crate::, super::, use aliases, and crates',
    frameworkReality: 'Multi-crate Cargo workspaces, feature flags, lib/bin/dev target separation',
  },
  {
    ecosystem: 'Go',
    typingAndRuntime: 'Statically typed, package-oriented compiler',
    discoveryBoundary: 'go.mod + go/packages metadata (without type checking)',
    syntaxAndModel: 'Header-only go/parser (ImportsOnly) expanding package imports to files',
    frameworkReality: 'internal/ packages, build tags, vendoring, and nested Go modules',
  },
  {
    ecosystem: 'Zig',
    typingAndRuntime: 'Statically typed, comptime & explicit allocators',
    discoveryBoundary: 'build.zig.zon + multi-package workspaces + .archignore',
    syntaxAndModel: 'std.zig.Ast.parse() scanning @import, @embedFile, and @cInclude',
    frameworkReality:
      'Zero build.zig execution, C interop headers, and strict ownership lifecycles',
  },
  {
    ecosystem: 'C# / .NET',
    typingAndRuntime: 'Statically typed, compiled for the CLR',
    discoveryBoundary: 'Solution (.sln or .slnx) or project (.csproj)',
    syntaxAndModel: 'Roslyn binds references to declarations across C# projects',
    frameworkReality: 'ASP.NET applications, generated code and multiple assemblies',
  },
  {
    ecosystem: 'Java',
    typingAndRuntime: 'Statically typed, compiled to JVM bytecode',
    discoveryBoundary: 'Compiled class directories and JAR archives',
    syntaxAndModel: 'Class-file inspection without loading application classes',
    frameworkReality: 'Maven and Gradle builds, Spring applications and multi-release JARs',
  },
  {
    ecosystem: 'PHP',
    typingAndRuntime: 'Dynamically typed with optional declarations',
    discoveryBoundary: 'Composer autoload roots, path repositories and .archignore',
    syntaxAndModel: 'PHP-Parser resolves names and the analyzer maps symbols to files and packages',
    frameworkReality: 'PSR-4 namespaces, Composer packages and runtime-generated classes',
  },
];

export const ingestionByLanguage: Record<WalkthroughLanguageId, LanguageIngestionContent> = {
  dotnet: dotnet.ingestion,
  java: java.ingestion,
  php: php.ingestion,
  typescript: {
    headline: 'Start from tsconfig.json so the compiler defines the exact project boundary.',
    plainSummary:
      'Instead of guessing which folders belong to your app, ArchUnitTS locates your TypeScript configuration, follows referenced sub-projects, and asks the TypeScript compiler to build syntax trees for every file.',
    steps: [
      {
        number: '01',
        title: 'Locate the root config and referenced projects',
        plain: 'Walk upward until tsconfig.json appears, then follow every project reference.',
        technical:
          'ts.readConfigFile() and ts.parseJsonConfigFileContent() expand include, exclude, and extends rules while a visited Set prevents config cycles.',
      },
      {
        number: '02',
        title: 'Build a TypeScript Program in memory',
        plain:
          'Hand the combined file list to the TypeScript compiler without emitting JavaScript.',
        technical:
          'ts.createProgram() parses every source file and its type declarations into SourceFile AST nodes.',
      },
      {
        number: '03',
        title: 'Visit static import declarations',
        plain: 'Inspect each parsed file and collect its module specifiers and import flavors.',
        technical:
          'ts.forEachChild() checks ts.isImportDeclaration() and tags each import as value, type, named, default, or namespace.',
      },
    ],
    filename: 'src/common/extraction/extract-graph.ts',
    codeCaption: 'Abridged from ArchUnitTS: config discovery, project references, and AST walk',
    code: [
      'function visitConfig(candidate: string) {',
      '  const resolvedConfig = path.resolve(candidate);',
      '  if (visitedConfigs.has(resolvedConfig)) return;',
      '  visitedConfigs.add(resolvedConfig);',
      '',
      '  const config = ts.readConfigFile(resolvedConfig, ts.sys.readFile);',
      '  const parsed = ts.parseJsonConfigFileContent(',
      '    config.config, ts.sys, path.dirname(resolvedConfig), {}, resolvedConfig,',
      '  );',
      '  contexts.push(parsed);',
      '',
      '  for (const ref of parsed.projectReferences ?? []) {',
      '    visitConfig(ts.resolveProjectReferencePath(ref));',
      '  }',
      '}',
      '',
      'const files = [...new Set(contexts.flatMap((c) => c.fileNames))];',
      'const program = ts.createProgram({ rootNames: files, options: rootOptions, host });',
      '',
      'for (const sourceFile of program.getSourceFiles()) {',
      '  ts.forEachChild(sourceFile, (node) => {',
      '    if (ts.isImportDeclaration(node)) recordImport(node, sourceFile);',
      '  });',
      '}',
    ].join('\n'),
    limitationTitle: 'Which imports count?',
    limitationCopy:
      'Static imports count by default. Set extendedDependencies: true to include re-exports, import() and require() calls with literal paths. Computed paths still depend on runtime values.',
  },
  python: {
    headline: 'Walk the directory tree, prune virtual environments, and parse with stdlib ast.',
    plainSummary:
      'ArchUnitPython has zero runtime dependencies. It walks your project folders, skips virtual environments and build caches in place, decodes each .py file as text, and parses it with Python’s built-in AST module.',
    steps: [
      {
        number: '01',
        title: 'Prune excluded folders during traversal',
        plain: 'Never even enter .venv, __pycache__, build, or paths listed in .archignore.',
        technical:
          'Mutating dirnames[:] in place inside os.walk(root) instructs Python not to descend into excluded subtrees.',
      },
      {
        number: '02',
        title: 'Parse each file without importing it',
        plain: 'Read the file as UTF-8 text and build an Abstract Syntax Tree safely.',
        technical:
          'ast.parse(source, filename=file_path) returns an ast.Module without executing top-level code or side effects.',
      },
      {
        number: '03',
        title: 'Walk all descendants and classify import context',
        plain:
          'Capture top-level imports plus imports nested inside functions, if blocks, or TYPE_CHECKING.',
        technical:
          'ast.walk(tree) inspects ast.Import, ast.ImportFrom, and literal importlib calls while filtering # archunit: ignore directives.',
      },
    ],
    filename: 'src/archunitpython/common/extraction/extract_graph.py',
    codeCaption: 'Abridged from ArchUnitPython: pruned directory walk and stdlib AST extraction',
    code: [
      'for dirpath, dirnames, filenames in os.walk(root):',
      '    # Mutate dirnames[:] in place so os.walk never enters .venv or build.',
      '    dirnames[:] = [',
      '        name for name in dirnames',
      '        if not _should_exclude_path(os.path.join(dirpath, name), root, excludes, is_dir=True)',
      '    ]',
      '    for filename in filenames:',
      '        if filename.endswith(".py"):',
      '            py_files.append(os.path.abspath(os.path.join(dirpath, filename)))',
      '',
      'def _extract_located_imports(file_path: str) -> list[_LocatedImport]:',
      '    with open(file_path, "r", encoding="utf-8", errors="replace") as handle:',
      '        source = handle.read()',
      '    tree = ast.parse(source, filename=file_path)',
      '',
      '    ignore_directives = _find_ignore_directives(source)',
      '    type_checking_ranges = _find_type_checking_ranges(tree)',
      '    for node in ast.walk(tree):',
      '        if isinstance(node, (ast.Import, ast.ImportFrom)):',
      '            record_import(node, type_checking_ranges)',
      '    return [imp for imp in imports if not _is_ignored_import(imp, ignore_directives)]',
    ].join('\n'),
    limitationTitle: 'Honest static boundary in Python',
    limitationCopy:
      'Files with syntax errors return zero imports instead of crashing the whole test suite. Computed module names such as importlib.import_module(var) are skipped because their target only exists at runtime.',
  },
  rust: {
    headline: 'Ask Cargo for workspace metadata, then parse the Rust module tree with syn.',
    plainSummary:
      'Rust projects organize files through Cargo manifests and explicit mod declarations. ArchUnitRust queries cargo metadata to understand workspace packages and targets, then parses source files with syn.',
    steps: [
      {
        number: '01',
        title: 'Discover workspace members via cargo metadata',
        plain:
          'Climb to the nearest Cargo.toml so workspace crates and targets are discovered accurately.',
        technical:
          'MetadataCommand::new().manifest_path(&manifest).no_deps() reveals every workspace package, target kind (lib/bin/test), and Cargo dependency scope.',
      },
      {
        number: '02',
        title: 'Walk each target from its crate root',
        plain: 'Follow mod declarations from src/lib.rs or src/main.rs into child module files.',
        technical:
          'ModuleExtractor indexes each LogicalModule path alongside its workspace-relative file path.',
      },
      {
        number: '03',
        title: 'Collect declarations and paths, including macro arguments',
        plain:
          'Flatten nested use trees and inspect paths in attributes and macro arguments that parse as Rust.',
        technical:
          'syn parses every file without invoking rustc; inline ignore comments are matched against declaration spans.',
      },
    ],
    filename: 'src/common/extraction/locate_project.rs + module_tree.rs',
    codeCaption: 'Abridged from ArchUnitRust: Cargo metadata discovery and module-tree walking',
    code: [
      'pub fn locate_project_from(locator: &ProjectLocator) -> Result<CargoProject, ArchUnitError> {',
      '    let manifest = locate_manifest(locator)?;',
      '    let mut command = MetadataCommand::new();',
      '    command.manifest_path(&manifest).no_deps();',
      '    let metadata = command.exec()?;',
      '    CargoProject::from_metadata(metadata)',
      '}',
      '',
      'for target in project.source_targets(options) {',
      '    let source = target.source();',
      '    let module = LogicalModule {',
      '        package: target.package().to_owned(),',
      '        dependency_scope: target.dependency_scope(),',
      '        target: format!("{}::{}@{}", target.package(), target.name(), source.identifier()),',
      '        segments: Vec::new(),',
      '    };',
      '    let module_dir = source.path().parent().map_or_else(PathBuf::new, Path::to_path_buf);',
      '    extractor.walk_source(source.path(), source.identifier(), module, module_dir, None);',
      '}',
    ].join('\n'),
    limitationTitle: 'Honest static boundary in Rust',
    limitationCopy:
      'ArchUnitRust reads source without expanding macros. Unknown references remain visible as diagnostics. A dependency check reports incomplete analysis if a missing or unparseable module blocks a selected path.',
  },
  ruby: {
    headline: 'Discover load paths and parse Ruby source safely with the official Prism parser.',
    plainSummary:
      'Because Ruby can run arbitrary code on require, executing files during analysis would be unsafe. ArchUnitRuby reads files as bytes and parses them with Ruby 3.3+ Prism to find literal require, require_relative, load, and autoload calls.',
    steps: [
      {
        number: '01',
        title: 'Resolve project root, .gemspec, and load paths',
        plain: 'Combine lib/, gemspec require_paths, and any explicit Rails or app/ load paths.',
        technical:
          'LoadPaths.resolve() canonicalizes roots and enforces that explicit load paths remain inside the project boundary.',
      },
      {
        number: '02',
        title: 'Parse Ruby source with Prism without execution',
        plain: 'Turn source text into a syntax tree with full line numbers and comment locations.',
        technical:
          'Prism.parse(File.binread(source_path), filepath: ...) never evaluates Ruby code and preserves comments for ignore directives.',
      },
      {
        number: '03',
        title: 'Visit literal dependency calls',
        plain:
          'Collect every require, require_relative, load, and autoload call with a literal string argument.',
        technical:
          'ImportVisitor < Prism::Visitor checks receiver safety (bare call or Kernel) and rejects imports suppressed by # archunit: ignore.',
      },
    ],
    filename: 'lib/archunit/extraction/extract_imports.rb + import_visitor.rb',
    codeCaption: 'Abridged from ArchUnitRuby: Prism AST parsing and ImportVisitor',
    code: [
      'def parsed_imports(source_path, profile)',
      '  source = File.binread(source_path)',
      '  parse_result = Prism.parse(source, filepath: source_path.to_s)',
      '  return [] unless parse_result.success?',
      '',
      '  visitor = ImportVisitor.new',
      '  visitor.visit(parse_result.value)',
      '  reject_ignored_imports(visitor.imports, parse_result.comments)',
      'end',
      '',
      'class ImportVisitor < Prism::Visitor',
      '  CALL_KINDS = {',
      '    require: ImportKind::REQUIRE,',
      '    require_relative: ImportKind::REQUIRE_RELATIVE,',
      '    autoload: ImportKind::AUTOLOAD,',
      '    load: ImportKind::LOAD',
      '  }.freeze',
      '',
      '  def visit_call_node(node)',
      '    record_import(node)',
      '    super',
      '  end',
      'end',
    ].join('\n'),
    limitationTitle: 'Honest static boundary in Ruby',
    limitationCopy:
      'Dynamic requires built from variables or metaprogramming cannot be resolved without running the app. For Rails projects using implicit constant autoloading, explicit load paths and clear module conventions keep static graphs predictable.',
  },
  go: {
    headline: 'Query go/packages for build membership, then parse only each file’s import header.',
    plainSummary:
      'Go gives us an elegant shortcut: imports always sit at the top of every .go file. ArchUnitGo asks the Go toolchain which files belong to the build (without type-checking) and parses only the import block of each file.',
    steps: [
      {
        number: '01',
        title: 'Ask the Go toolchain which files are in the build',
        plain: 'Let go list handle go.mod, build tags, vendoring, and nested modules.',
        technical:
          'packages.Load() requests only NeedName | NeedFiles | NeedForTest | NeedModule, deliberately skipping type-checking for speed.',
      },
      {
        number: '02',
        title: 'Parse only file headers with go/parser',
        plain:
          'Read the import declarations at the top of each file and stop before the function bodies.',
        technical:
          'parser.ParseFile(..., parser.ImportsOnly | parser.ParseComments | parser.SkipObjectResolution) makes even huge generated files nearly free to scan.',
      },
      {
        number: '03',
        title: 'Classify import flavor and ignore directives',
        plain:
          'Keep the line, column, and spelling of each import alongside its kind and any //archunit:ignore directive.',
        technical:
          'If a file has a syntax error further down in its body, the intact import header still yields usable dependency evidence.',
      },
    ],
    filename: 'common/extraction/extract_imports.go',
    codeCaption: 'Abridged from ArchUnitGo: header-only AST parsing with go/parser',
    code: [
      'func ExtractImports(path string) ([]ImportInfo, error) {',
      '    fileSet := token.NewFileSet()',
      '    // Parse only the import header and comments; skip bodies and object resolution.',
      '    mode := parser.ImportsOnly | parser.ParseComments | parser.SkipObjectResolution',
      '    parsed, parseError := parser.ParseFile(fileSet, path, nil, mode)',
      '    if parsed == nil {',
      '        return nil, archerror.NewTechnicalError("parse the imports of", path, parseError)',
      '    }',
      '',
      '    directives := newIgnoreDirectives(fileSet, parsed)',
      '    imports := make([]ImportInfo, 0, len(parsed.Imports))',
      '    for _, spec := range parsed.Imports {',
      '        if imported, ok := importInfo(spec, directives); ok {',
      '            position := fileSet.PositionFor(spec.Pos(), false)',
      '            imported.Line, imported.Column = position.Line, position.Column',
      '            imports = append(imports, imported)',
      '        }',
      '    }',
      '    if parseError != nil {',
      '        return imports, archerror.NewTechnicalError("parse the imports of", path, parseError)',
      '    }',
      '    return imports, nil',
      '}',
    ].join('\n'),
    limitationTitle: 'Honest static boundary in Go',
    limitationCopy:
      'Files excluded by active build constraints are omitted unless you pass SourceOptions.BuildTags. Reflection or runtime plugin loading has no static import edge and is never fabricated.',
  },
  zig: {
    headline: 'Locate build.zig.zon and parse with std.zig.Ast without executing build.zig.',
    plainSummary:
      'Zig makes every import explicit through builtins like @import("..."). ArchUnitZig locates your package or workspace, reads .archignore, and uses Zig’s own standard-library AST parser with explicit memory ownership.',
    steps: [
      {
        number: '01',
        title: 'Locate package or workspace root and .archignore',
        plain:
          'Search upward for build.zig.zon (or build.zig) and load ignore policies without running build scripts.',
        technical:
          'project_locator.locateProject() returns a canonical root; workspace.load() discovers multi-package layouts deterministically.',
      },
      {
        number: '02',
        title: 'Parse with Zig’s standard AST parser',
        plain:
          'Build a real syntax tree so comments and string literals never trigger false matches.',
        technical:
          'std.zig.Ast.parse(allocator, source, .zig) enforces strict or permissive syntax diagnostics and cleans up via defer tree.deinit(allocator).',
      },
      {
        number: '03',
        title: 'Extract @import, @embedFile, and @cInclude builtins',
        plain:
          'Decode escaped string literals and mark whether a dependency lives inside a test block.',
        technical:
          'Token scanning recognizes std, builtin, root, .zig, .zon, named modules, embedded files, and C headers inside @cImport blocks.',
      },
    ],
    filename: 'src/common/extraction/source_parser.zig',
    codeCaption: 'Abridged from ArchUnitZig: std.zig.Ast parsing and builtin dependency extraction',
    code: [
      'var tree = try std.zig.Ast.parse(allocator, source, .zig);',
      'defer tree.deinit(allocator);',
      '',
      'const tags = tree.tokens.items(.tag);',
      'var index: usize = 0;',
      'while (index < tree.tokens.len) : (index += 1) {',
      '    if (tags[index] != .builtin) continue;',
      '    const builtin = tree.tokenSlice(@intCast(index));',
      '    const kind: ?ReferenceBuiltin = if (std.mem.eql(u8, builtin, "@import")) .import',
      '        else if (std.mem.eql(u8, builtin, "@embedFile")) .embedded_file',
      '        else if (std.mem.eql(u8, builtin, "@cInclude") and insideCImport(&tree, index)) .c_header',
      '        else null;',
      '    const recognized = kind orelse continue;',
      '',
      '    if (index + 3 >= tree.tokens.len or tags[index + 1] != .l_paren or',
      '        tags[index + 2] != .string_literal or tags[index + 3] != .r_paren)',
      '    {',
      '        try addDiagnosticOrFail(allocator, &result, strictness, error_context,',
      '            .non_literal_operand, tokenLocation(&tree, @intCast(index)));',
      '        continue;',
      '    }',
      '    const raw_literal = tree.tokenSlice(@intCast(index + 2));',
      '    const decoded = try std.zig.string_literal.parseAlloc(allocator, raw_literal);',
      '    errdefer allocator.free(decoded);',
      '    try result.references.append(allocator, .{',
      '        .target = decoded,',
      '        .kind = switch (recognized) {',
      '            .import => importKindForTarget(decoded),',
      '            .embedded_file => .embedded_file,',
      '            .c_header => .c_header,',
      '        },',
      '        .location = tokenLocation(&tree, @intCast(index)),',
      '        .inside_test_declaration = insideTestDeclaration(&tree, index),',
      '    });',
      '}',
    ].join('\n'),
    limitationTitle: 'Honest static boundary in Zig',
    limitationCopy:
      'Non-literal operands such as @import(computed_name) cannot be resolved without evaluating comptime build scripts. Strict mode fails cleanly with a diagnostic; permissive mode records it and continues.',
  },
};

export const resolutionByLanguage: Record<WalkthroughLanguageId, LanguageResolutionContent> = {
  dotnet: dotnet.resolution,
  java: java.resolution,
  php: php.resolution,
  typescript: {
    headline: 'Resolve module text inside every matching tsconfig compiler context.',
    plainSummary:
      'A specifier like "../db/db" or "@orders/domain" means nothing until TypeScript applies baseUrl, paths, and moduleResolution rules. ArchUnitTS resolves it in every referenced config that owns the file and normalizes the target relative to the root.',
    story: [
      {
        stage: '1 / Observe',
        token: "import { startDb } from '../db/db'",
        summary:
          'The AST supplies the written module specifier and its import kinds (value, named).',
      },
      {
        stage: '2 / Context',
        token: 'sourceCompilerOptions[]',
        summary: 'Every referenced tsconfig containing this file contributes a compiler context.',
      },
      {
        stage: '3 / Resolve',
        token: 'ts.resolveModuleName()',
        summary:
          'TypeScript resolves aliases, index files, and extensions, with ImportPathsResolver fallback.',
      },
      {
        stage: '4 / Edge',
        token: 'src/ui/ui.ts → src/db/db.ts',
        summary: 'Normalized POSIX path, external flag, and importKinds are appended to Edge[].',
      },
    ],
    edgeShapeNote:
      'Raw graph type: Edge[] with { source, target, external, importKinds }. A self-edge (source === target) is added for every project file so files with zero imports still exist as graph nodes.',
    filename: 'src/common/extraction/extract-graph.ts',
    codeCaption: 'Abridged from ArchUnitTS: multi-context module resolution and Edge construction',
    code: [
      'const resolvedModules = new Map<string, ts.ResolvedModuleFull>();',
      'for (const compilerOptions of sourceCompilerOptions) {',
      '  let resolved = ts.resolveModuleName(',
      '    moduleText, sourceFile.fileName, compilerOptions, compilerHost,',
      '  ).resolvedModule;',
      '',
      '  if (!resolved) {',
      '    const suggestion = new ImportPathsResolver(compilerOptions)',
      '      .getImportSuggestions(moduleText, path.dirname(normalizedSource))?.[0];',
      '    if (suggestion && suggestion !== moduleText) {',
      '      resolved = ts.resolveModuleName(',
      '        suggestion, sourceFile.fileName, compilerOptions, compilerHost,',
      '      ).resolvedModule;',
      '    }',
      '  }',
      '  if (resolved) resolvedModules.set(identityOf(resolved), resolved);',
      '}',
      '',
      'for (const resolved of resolvedModules.values()) {',
      '  edges.push({',
      '    source: normalizeWindowsPaths(normalizedSource),',
      '    target: normalizeWindowsPaths(path.relative(rootDir, resolved.resolvedFileName)),',
      '    external: resolved.isExternalLibraryImport ?? false,',
      '    importKinds: determineImportKinds(importNode),',
      '  });',
      '}',
    ].join('\n'),
  },
  python: {
    headline: 'Map relative dots and package names onto concrete .py and __init__.py files.',
    plainSummary:
      'Python syntax records intermediate _LocatedImport objects. The resolver walks parent packages for leading dots (like "..db"), checks real module and package files on disk, classifies internal vs. external targets, and merges parallel edges.',
    story: [
      {
        stage: '1 / Locate',
        token: 'from ..db import session',
        summary: 'The AST parser records module_name="..db", line number, aliases, and context.',
      },
      {
        stage: '2 / Resolve',
        token: '_resolve_import_targets()',
        summary: 'Tests module.py, package/__init__.py, and multi-target namespace packages.',
      },
      {
        stage: '3 / Classify',
        token: 'target in discovered_files',
        summary:
          'Files inside the scanned project become internal edges; stdlib and pip packages become external.',
      },
      {
        stage: '4 / Merge',
        token: '_merge_edges(edges)',
        summary:
          'Duplicate source/target pairs combine into one immutable Edge with merged import_kinds.',
      },
    ],
    edgeShapeNote:
      'Raw graph type: Graph = list[Edge]. Every discovered .py file receives a self-edge so isolated modules remain visible to naming, placement, and metrics rules.',
    filename: 'src/archunitpython/common/extraction/extract_graph.py',
    codeCaption: 'Abridged from ArchUnitPython: target resolution and parallel edge merging',
    code: [
      'for located_import in _extract_located_imports(file_path):',
      '    for resolved, is_external in _resolve_import_targets(',
      '        located_import, file_path, project_path',
      '    ):',
      '        if resolved and resolved != normalized_source:',
      '            if not is_external and resolved not in normalized_py_file_set:',
      '                continue',
      '            edges.append(Edge(',
      '                source=normalized_source,',
      '                target=resolved,',
      '                external=is_external,',
      '                import_kinds=_edge_import_kinds(located_import),',
      '            ))',
      '',
      '# Equal (source, target) pairs merge into one Edge with combined import_kinds.',
      'return _merge_edges(edges)',
    ].join('\n'),
  },
  rust: {
    headline: 'Resolve crate::, super::, local aliases, and Cargo workspace crates.',
    plainSummary:
      'ArchUnitRust matches each parsed path against the crate’s LogicalModule index using longest-prefix resolution, follows local use aliases, and classifies external crates against Cargo metadata.',
    story: [
      {
        stage: '1 / Parse',
        token: 'use crate::db::pool;',
        summary:
          'syn flattens nested use trees and captures leading_colon, segments, and bindings.',
      },
      {
        stage: '2 / Prefix',
        token: 'longest_prefix(index, ...)',
        summary: 'Matches crate::, self::, and super:: paths to the deepest indexed source file.',
      },
      {
        stage: '3 / Cargo',
        token: 'project.dependency_targets()',
        summary:
          'Renamed workspace crates resolve to internal files; third-party crates become external targets.',
      },
      {
        stage: '4 / Graph',
        token: 'Graph::from_edges(edges)',
        summary:
          'Normalizes identifiers, adds self-edges for every file, and merges parallel import kinds.',
      },
    ],
    edgeShapeNote:
      'Each merged edge preserves the source and target, import kinds, and reference locations. GraphExtraction also carries diagnostics that tell a rule when part of a path could not be checked.',
    filename: 'src/common/extraction/extract_graph.rs + extract_dependencies.rs',
    codeCaption: 'Abridged from ArchUnitRust: resolving references into a merged Graph',
    code: [
      'let (dependencies, path_blockers) =',
      '    extract_dependencies_from_sources(project, options, &sources);',
      'let mut edges = sources',
      '    .iter()',
      '    .map(|source| Edge::self_edge(source.identifier()))',
      '    .collect::<Vec<_>>();',
      '',
      'edges.extend(dependencies.references().iter().filter_map(|reference| {',
      '    reference.target().map(|target| {',
      '        let location = DependencyLocation::new(',
      '            reference.line(), reference.column(), reference.kind(), reference.written(),',
      '        );',
      '        Edge::new(',
      '            reference.source(),',
      '            target.as_str(),',
      '            target.is_external(),',
      '            [reference.kind()],',
      '        ).with_locations([location])',
      '    })',
      '}));',
      '',
      'Ok(GraphExtraction::new(',
      '    Graph::from_edges(edges), dependencies.diagnostics().to_vec(), path_blockers,',
      '))',
    ].join('\n'),
  },
  ruby: {
    headline: 'Use Ruby’s own feature resolver across project load paths without loading code.',
    plainSummary:
      'ArchUnitRuby maps require_relative from the importing file’s folder and resolves require/autoload through project load paths and $LOAD_PATH.resolve_feature_path, memoizing repeated lookups for speed.',
    story: [
      {
        stage: '1 / Visit',
        token: "require_relative '../db/repo'",
        summary: 'Prism captures the literal feature string, call kind, and line range.',
      },
      {
        stage: '2 / Search',
        token: 'import_search_roots()',
        summary:
          'Uses caller directory for require_relative, or project lib/, .gemspec, and Rails load paths.',
      },
      {
        stage: '3 / Resolve',
        token: '$LOAD_PATH.resolve_feature_path',
        summary: 'Finds the concrete .rb file using Ruby’s native feature resolution semantics.',
      },
      {
        stage: '4 / Merge',
        token: 'merge_parallel_edges(edges)',
        summary:
          'Combines self-edges and dependency edges into an immutable ArchUnit::Common::Extraction::Graph.',
      },
    ],
    edgeShapeNote:
      'Raw graph type: Graph wrapping frozen Edge objects with { source, target, external, import_kinds }. Repeated feature resolutions hit a per-run resolution_cache.',
    filename: 'lib/archunit/extraction/resolve_import.rb + extract_graph.rb',
    codeCaption: 'Abridged from ArchUnitRuby: native feature resolution and parallel edge merge',
    code: [
      'def resolve_feature(module_name, roots, import_kind)',
      '  feature_candidates(module_name, roots).each do |candidate|',
      '    resolution = $LOAD_PATH.resolve_feature_path(candidate)',
      '    return resolution.last if resolution',
      '  end',
      '  return if import_kind == ImportKind::REQUIRE_RELATIVE',
      '',
      '  $LOAD_PATH.resolve_feature_path(module_name)&.last',
      'end',
      '',
      'def merge_parallel_edges(edges)',
      '  edges.group_by { |edge| [edge.source, edge.target] }.values.map do |group|',
      '    first = group.first',
      '    Edge.new(',
      '      source: first.source, target: first.target,',
      '      external: first.external, import_kinds: group.flat_map(&:import_kinds)',
      '    )',
      '  end',
      'end',
    ].join('\n'),
  },
  go: {
    headline: 'Expand each internal Go package import into edges targeting its compiled files.',
    plainSummary:
      'In Go, source files import packages rather than individual files, yet architecture rules talk about files, folders, and packages alike. ArchUnitGo expands an internal package import into one directed edge per file compiled into that package.',
    story: [
      {
        stage: '1 / Header',
        token: 'import "app/internal/db"',
        summary:
          'go/parser extracts the unquoted package path and import kind (plain, aliased, blank, dot).',
      },
      {
        stage: '2 / Classify',
        token: 'b.targets.classify(path)',
        summary:
          'Checks the package table reported by go/packages to distinguish internal vs. external modules.',
      },
      {
        stage: '3 / Expand',
        token: 'for _, target := range targets',
        summary:
          'Internal packages fan out to every non-test .go file in that package; external stays as one path.',
      },
      {
        stage: '4 / Graph',
        token: 'NewGraph(edges...)',
        summary:
          'Deduplicates parallel edges, unions ImportKind bitflags, and guarantees deterministic sort order.',
      },
    ],
    edgeShapeNote:
      'Each edge retains the line, column, and spelling of the original import. Even when tests are included, an import points only to the non-test files that build the package.',
    filename: 'common/extraction/extract_graph.go',
    codeCaption: 'Abridged from ArchUnitGo: classifying package paths and expanding file edges',
    code: [
      'for _, imported := range imports {',
      '    if options.IgnoresImport(imported) {',
      '        continue',
      '    }',
      '    targets, external := b.targets.classify(imported.Path)',
      '    if external {',
      '        // Stdlib or third-party module: keep the exact import path as an external target.',
      '        edge := NewEdge(node.Identifier, imported.Path, true, imported.Kind)',
      '        edges = append(edges, writtenAt(edge, imported))',
      '        continue',
      '    }',
      '    // Internal Go package: a file importing the package depends on every file compiled in it.',
      '    for _, target := range targets {',
      '        edge := NewEdge(node.Identifier, target, false, imported.Kind)',
      '        edges = append(edges, writtenAt(edge, imported))',
      '    }',
      '}',
    ].join('\n'),
  },
  zig: {
    headline: 'Classify relative files, workspace modules, and C headers into an owned graph.',
    plainSummary:
      'ArchUnitZig resolves relative .zig, .zon, and @embedFile paths from the importing file, maps named modules through optional workspace overrides, keeps std and C headers as external edges, and normalizes everything into an allocator-owned Graph.',
    story: [
      {
        stage: '1 / Extract',
        token: '@import("../db/repo.zig")',
        summary:
          'std.zig.Ast yields decoded target string, ImportKind, source location, and test-block status.',
      },
      {
        stage: '2 / Resolve',
        token: 'resolveRelativeReference()',
        summary:
          'Normalizes relative paths within the package root or qualifies cross-package workspace targets.',
      },
      {
        stage: '3 / Classify',
        token: 'classifier.classifyReference()',
        summary:
          'Separates internal source files from std, builtin, named packages, and @cInclude headers.',
      },
      {
        stage: '4 / Normalize',
        token: 'graph_normalizer.normalizeGraph()',
        summary:
          'Adds self-edges, merges parallel endpoints, and sorts the graph into a reproducible order.',
      },
    ],
    edgeShapeNote:
      'Raw graph type: owned Graph value cleaned up with defer graph.deinit(allocator). Cached lookups always return independent deep clones.',
    filename: 'src/common/extraction/project_graph.zig',
    codeCaption:
      'Abridged from ArchUnitZig: classifying references and normalizing the owned Graph',
    code: [
      'for (parsed.references.items) |reference| {',
      '    if (reference.kind == .embedded_file and !options.include_resources) continue;',
      '    if (reference.kind == .c_header and !options.include_c_imports) continue;',
      '    if (reference.inside_test_declaration and !options.include_test_imports) continue;',
      '',
      '    var classified_ref = try classify(',
      '        allocator, io, project_root, source_path, reference, options, diagnostics,',
      '    );',
      '    references.append(allocator, classified_ref) catch {',
      '        classified_ref.deinit(allocator);',
      '        return error.OutOfMemory;',
      '    };',
      '}',
      '',
      'source.references = references.items;',
      'return graph_normalizer.normalizeGraph(allocator, sources);',
    ].join('\n'),
  },
};

const rustProject = projectBySlug.get('rust')!;
const goProject = projectBySlug.get('go')!;
const zigProject = projectBySlug.get('zig')!;

export const rulesAndEvaluationByLanguage: Record<WalkthroughLanguageId, LanguageRuleExamples> = {
  dotnet: dotnet.rules,
  java: java.rules,
  php: php.rules,
  typescript: {
    boundaryTitle: 'Boundary rule: UI must not depend on Database',
    boundaryFilename: 'architecture.test.ts',
    boundaryCode: [
      "import { projectFiles } from 'archunit';",
      '',
      "it('keeps UI independent from database code', async () => {",
      '  const rule = projectFiles()',
      "    .inFolder('src/ui/**')",
      '    .shouldNot()',
      '    .dependOnFiles()',
      "    .inFolder('src/db/**');",
      '',
      '  await expect(rule).toPassAsync();',
      '});',
    ].join('\n'),
    cycleTitle: 'Cycle rule: production code must stay acyclic',
    cycleFilename: 'cycles.test.ts',
    cycleCode: [
      "import { projectFiles } from 'archunit';",
      '',
      "it('has no circular dependencies in src', async () => {",
      '  const rule = projectFiles()',
      "    .inFolder('src/**')",
      '    .should()',
      '    .haveNoCycles();',
      '',
      '  await expect(rule).toPassAsync();',
      '});',
    ].join('\n'),
    evaluationCaption:
      'Abridged from ArchUnitTS: edge projection, empty-selection guards, and mood check',
    evaluationFilename: 'src/files/assertion/depend-on-files.ts',
    evaluationCode: [
      'const graph = await extractGraph(configFileName, options);',
      'const projected = projectEdges(graph, perEdge());',
      '',
      'const matchingSources = projected.filter((edge) =>',
      '  matchesAllPatterns(edge.sourceLabel, sourceFilters),',
      ');',
      'const matchingTargets = projected.filter((edge) =>',
      '  matchesAllPatterns(edge.targetLabel, targetFilters),',
      ');',
      'if (matchingSources.length === 0 && !allowEmptyTests) {',
      '  return [new EmptyTestViolation(sourceFilters)];',
      '}',
      'if (matchingTargets.length === 0 && !allowEmptyTests) {',
      '  return [new EmptyTestViolation(targetFilters)];',
      '}',
      '',
      'return projected',
      '  .filter((edge) =>',
      '    isNegated',
      '      ? matchingSources.includes(edge) && matchingTargets.includes(edge)',
      '      : matchingSources.includes(edge) && !matchingTargets.includes(edge),',
      '  )',
      '  .map((edge) => new ViolatingFileDependency(edge, isNegated));',
    ].join('\n'),
    emptyGuardNote:
      'Checks both subject and object selections by default, emitting EmptyTestViolation unless allowEmptyTests: true is passed.',
  },
  python: {
    boundaryTitle: 'Boundary rule: UI must not depend on Database',
    boundaryFilename: 'test_architecture.py',
    boundaryCode: [
      'from archunitpython import project_files, assert_passes',
      '',
      'def test_ui_does_not_depend_on_db():',
      '    rule = (',
      '        project_files("src/")',
      '        .in_path("**/ui/**")',
      '        .should_not()',
      '        .depend_on_files()',
      '        .in_path("**/db/**")',
      '        .because("UI code must not own persistence")',
      '    )',
      '    assert_passes(rule)',
    ].join('\n'),
    cycleTitle: 'Cycle rule: production code must stay acyclic',
    cycleFilename: 'test_cycles.py',
    cycleCode: [
      'from archunitpython import project_files, assert_passes',
      '',
      'def test_src_has_no_cycles():',
      '    rule = (',
      '        project_files("src/")',
      '        .should()',
      '        .have_no_cycles()',
      '    )',
      '    assert_passes(rule)',
    ].join('\n'),
    evaluationCaption: 'Abridged from ArchUnitPython: internal-edge projection and filter matching',
    evaluationFilename: 'src/archunitpython/files/assertion/depend_on_files.py',
    evaluationCode: [
      'graph = extract_graph(self._project_path, options=options)',
      'edges = project_edges(graph, per_internal_edge())',
      '',
      'violations = []',
      'for edge in edges:',
      '    source_matches = all(',
      '        matches_pattern(edge.source_label, f) for f in subject_filters',
      '    )',
      '    if not source_matches:',
      '        continue',
      '',
      '    target_matches = all(',
      '        matches_pattern(edge.target_label, f) for f in object_filters',
      '    )',
      '    if is_negated and target_matches:',
      '        violations.append(ViolatingFileDependency(dependency=edge, is_negated=True))',
      '    elif not is_negated and not target_matches:',
      '        violations.append(ViolatingFileDependency(dependency=edge, is_negated=False))',
      'return violations',
    ].join('\n'),
    emptyGuardNote:
      'Cycle and pattern checks call empty_selection() when no files match. Dependency rules can pass without checking any edges if the selector misses every file. Try a known violation to verify the selection.',
  },
  rust: {
    boundaryTitle: 'Boundary rule: API must not depend on Database',
    boundaryFilename: rustProject.codeFilename,
    boundaryCode: rustProject.code,
    cycleTitle: 'Cycle rule: production targets must stay acyclic',
    cycleFilename: rustProject.deepDiveFilename,
    cycleCode: rustProject.deepDiveCode,
    evaluationCaption: 'Actual Rust evaluator: pure iterator pipeline over projected edges',
    evaluationFilename: 'src/files/assertion/depend_on_files.rs',
    evaluationCode: [
      'pub fn gather_file_dependency_violations(',
      '    edges: &[ProjectedEdge],',
      '    subject_filters: &[Filter],',
      '    object_filters: &[Filter],',
      '    is_negated: bool,',
      ') -> Vec<Violation> {',
      '    edges',
      '        .iter()',
      '        .filter(|edge| matches_all(&edge.source_label, subject_filters))',
      '        .filter(|edge| {',
      '            let target_matches =',
      '                !object_filters.is_empty() && matches_all(&edge.target_label, object_filters);',
      '            target_matches == is_negated',
      '        })',
      '        .cloned()',
      '        .map(|edge| FileDependencyViolation::new(edge, is_negated))',
      '        .map(Violation::from)',
      '        .collect()',
      '}',
    ].join('\n'),
    emptyGuardNote:
      'Stale selectors fail fast with EmptyTestViolation unless CheckOptions::new().with_allow_empty_tests(true) is passed explicitly.',
  },
  ruby: {
    boundaryTitle: 'Boundary rule: API must not depend on Database',
    boundaryFilename: 'spec/architecture_spec.rb',
    boundaryCode: [
      "require 'archunit'",
      '',
      "RSpec.describe 'architecture' do",
      "  it 'keeps API away from database code' do",
      '    rule = ArchUnit.project_files',
      "      .in_folder('app/api/**')",
      '      .should_not.depend_on_files',
      "      .in_folder('app/database/**')",
      '',
      '    expect(rule).to pass',
      '  end',
      'end',
    ].join('\n'),
    cycleTitle: 'Cycle rule: application files must stay acyclic',
    cycleFilename: 'spec/cycles_spec.rb',
    cycleCode: [
      "require 'archunit'",
      '',
      "RSpec.describe 'cycles' do",
      "  it 'has no circular requires across app/' do",
      "    rule = ArchUnit.project_files.in_folder('app/**')",
      '      .should.have_no_cycles',
      '',
      '    expect(rule).to pass',
      '  end',
      'end',
    ].join('\n'),
    evaluationCaption: 'Actual Ruby evaluator: pure filter_map over ProjectedEdge values',
    evaluationFilename: 'lib/archunit/files/assertion/depend_on_files.rb',
    evaluationCode: [
      'def gather_file_dependency_violations(edges, subject_filters, object_filters, is_negated:)',
      '  edges.filter_map do |edge|',
      '    next unless PatternMatching.matches_all_patterns?(edge.source_label, subject_filters)',
      '',
      '    target_matches = PatternMatching.matches_all_patterns?(edge.target_label, object_filters)',
      '    next unless is_negated ? target_matches : !target_matches',
      '',
      '    FileDependencyViolation.new(dependency: edge, is_negated:)',
      '  end',
      'end',
    ].join('\n'),
    emptyGuardNote:
      'Every rule terminal guards against empty subject/object matches and returns EmptyTestViolation unless allow_empty_tests is configured.',
  },
  go: {
    boundaryTitle: 'Boundary rule: API must not depend on Database',
    boundaryFilename: goProject.codeFilename,
    boundaryCode: goProject.code,
    cycleTitle: 'Cycle rule: internal packages must stay acyclic',
    cycleFilename: goProject.deepDiveFilename,
    cycleCode: goProject.deepDiveCode,
    evaluationCaption: 'Go groups offending imports by source file and keeps their locations',
    evaluationFilename: 'files/assertion/gather_dependency_violations.go',
    evaluationCode: [
      'found := make(map[string][]string, len(files))',
      'written := make(map[string][]extraction.Edge, len(files))',
      'for _, dependency := range dependencies {',
      '    source := dependency.SourceLabel()',
      '    found[source] = append(found[source], dependency.TargetLabel())',
      '    written[source] = append(written[source], dependency.CumulatedEdges()...)',
      '}',
      '',
      'violations := make([]kernel.Violation, 0, len(files))',
      'for _, file := range files {',
      '    if mood.Holds(len(found[file]) > 0) {',
      '        continue',
      '    }',
      '    violation := NewDependencyViolation(file, required, found[file], mood)',
      '    violation.Edges = extraction.NewGraph(written[file]...)',
      '    violations = append(violations, violation)',
      '}',
      'return violations',
    ].join('\n'),
    emptyGuardNote:
      'Go resolves subject and object file populations before projection and emits EmptyTestViolation when either population is empty so renamed folders never silently turn rules green.',
  },
  zig: {
    boundaryTitle: 'Boundary rule: API must not depend on Storage',
    boundaryFilename: zigProject.deepDiveFilename,
    boundaryCode: zigProject.deepDiveCode,
    cycleTitle: 'Cycle rule: production files must stay acyclic',
    cycleFilename: zigProject.codeFilename,
    cycleCode: zigProject.code,
    evaluationCaption:
      'Actual Zig evaluator: binary-searched target sets with explicit allocator cleanup',
    evaluationFilename: 'src/files/assertion/depend_on_files.zig',
    evaluationCode: [
      'for (subject_paths) |source_path| {',
      '    violating_edges.clearRetainingCapacity();',
      '    for (edges) |*edge| {',
      '        if (!std.mem.eql(u8, source_path, edge.source_label)) continue;',
      '        if (mood.holds(contains(object_paths, edge.target_label))) continue;',
      '        try violating_edges.append(allocator, edge);',
      '    }',
      '    if (violating_edges.items.len == 0) continue;',
      '    var payload = try assertion.FileDependencyViolation.initClonePointers(',
      '        allocator, source_path, violating_edges.items, mood,',
      '    );',
      '    var violation = assertion.Violation.fromFileDependencyMove(&payload);',
      '    result.appendMove(allocator, &violation) catch |failure| {',
      '        violation.deinit(allocator);',
      '        return failure;',
      '    };',
      '}',
    ].join('\n'),
    emptyGuardNote:
      'Sorted slices let Zig binary-search object membership without allocating hash maps, and empty subject selectors raise EmptyTestViolation unless allow_empty_tests is set.',
  },
};

export const cycleCodeByLanguage: Record<WalkthroughLanguageId, LanguageCycleCode> = {
  dotnet: dotnet.cycle,
  java: java.cycle,
  php: php.cycle,
  typescript: {
    headline: 'Map file labels to compact integer IDs, run Tarjan SCC, then Johnson per SCC.',
    note: 'ArchUnitTS maps string file paths to integer vertex IDs once, partitions the graph with Tarjan, skips acyclic singletons, and runs Johnson only on components containing more than one edge.',
    filename: 'src/common/projection/cycles/cycles.ts',
    code: [
      'export function calculateCycles(idEdges: NumberEdge[]) {',
      '  const cycles: Array<NumberEdge[]> = [];',
      '  const tarjan = new TrajanSCC();',
      '  const stronglyConnectedComponents = tarjan.findStronglyConnectedComponents(idEdges);',
      '',
      '  stronglyConnectedComponents.forEach((scc) => {',
      '    const johnson = new JohnsonsAPSP();',
      '    if (scc.length > 1) {',
      '      cycles.push(...johnson.findSimpleCycles(scc));',
      '    }',
      '  });',
      '  return cycles;',
      '}',
    ].join('\n'),
  },
  python: {
    headline: 'Tarjan DFS isolates cyclic components; Johnson enumerates every simple loop.',
    note: 'Pure-Python TarjanSCC and JohnsonsAPSP run in memory over NumberEdge lists with zero third-party graph dependencies.',
    filename: 'src/archunitpython/common/projection/cycles/tarjan_scc.py + cycles.py',
    code: [
      'def calculate_cycles(edges: list[NumberEdge]) -> list[list[NumberEdge]]:',
      '    cycles: list[list[NumberEdge]] = []',
      '    sccs = TarjanSCC().find_strongly_connected_components(edges)',
      '',
      '    for scc in sccs:',
      '        if len(scc) > 1:',
      '            cycles.extend(JohnsonsAPSP().find_simple_cycles(scc))',
      '    return cycles',
      '',
      '# Inside TarjanSCC._visit(vertex):',
      'vertex.index = vertex.lowlink = self._index',
      'self._index += 1',
      'self._stack.append(vertex)',
      'for neighbour_id in vertex.neighbours:',
      '    w = self._graph[neighbour_id]',
      '    if w.index < 0:',
      '        self._visit(w)',
      '        vertex.lowlink = min(vertex.lowlink, w.lowlink)',
      '    elif w in self._stack:',
      '        vertex.lowlink = min(vertex.lowlink, w.index)',
    ].join('\n'),
  },
  rust: {
    headline: 'Find a shortest cycle through every file in a loop.',
    note: 'ArchUnitRust uses Tarjan to isolate strongly connected components. Within each one, the file rule searches breadth-first and reports shared loops once. The lower-level project_cycles API still offers full enumeration with Johnson’s algorithm.',
    filename: 'src/common/projection/cycles/shortest_cycles.rs',
    code: [
      'pub(crate) fn shortest_cycles(adjacency: &Adjacency) -> Vec<Vec<usize>> {',
      '    let adjacency = without_self_loops(adjacency);',
      '    let mut cycles = BTreeSet::new();',
      '',
      '    for component in tarjan_scc(&adjacency, adjacency.keys().copied()) {',
      '        if component.len() > 1 {',
      '            cycles.extend(ComponentSearch::new(&adjacency, component).shortest_cycles());',
      '        }',
      '    }',
      '',
      '    let mut cycles = cycles.into_iter().collect::<Vec<_>>();',
      '    cycles.sort_by_key(Vec::len);',
      '    cycles',
      '}',
    ].join('\n'),
  },
  ruby: {
    headline: 'Clean TarjanScc + JohnsonCycles pipeline over sorted adjacency maps.',
    note: 'ArchUnitRuby tracks an explicit @on_stack Set for O(1) back-edge checks and sorts each extracted component before running Johnson’s circuit search.',
    filename: 'lib/archunit/common/projection/cycles/tarjan_scc.rb',
    code: [
      'def visit(vertex)',
      '  index_vertex(vertex)',
      '',
      '  neighbours(vertex).each do |neighbour|',
      '    if !@indices.key?(neighbour)',
      '      visit(neighbour)',
      '      @lowlinks[vertex] = [@lowlinks.fetch(vertex), @lowlinks.fetch(neighbour)].min',
      '    elsif @on_stack.include?(neighbour)',
      '      @lowlinks[vertex] = [@lowlinks.fetch(vertex), @indices.fetch(neighbour)].min',
      '    end',
      '  end',
      '',
      '  extract_component(vertex) if @lowlinks.fetch(vertex) == @indices.fetch(vertex)',
      'end',
    ].join('\n'),
  },
  go: {
    headline: 'Find connected components, then enumerate their circuits.',
    note: 'ArchUnitGo uses Tarjan to group mutually reachable files. ProjectCircuits runs Johnson’s search inside each group and lets callers limit the number of cycles in a report.',
    filename: 'common/projection/cycles/tarjan_scc.go + johnson_circuits.go',
    code: [
      'func (s *tarjanSearch) visit(label string) {',
      '    s.index[label] = s.next',
      '    s.lowLink[label] = s.next',
      '    s.next++',
      '    s.stack = append(s.stack, label)',
      '    s.onStack[label] = true',
      '',
      '    for _, successor := range s.successors[label] {',
      '        if _, visited := s.index[successor]; !visited {',
      '            s.visit(successor)',
      '            s.lowLink[label] = min(s.lowLink[label], s.lowLink[successor])',
      '        } else if s.onStack[successor] {',
      '            s.lowLink[label] = min(s.lowLink[label], s.index[successor])',
      '        }',
      '    }',
      '    if s.lowLink[label] == s.index[label] {',
      '        s.components = append(s.components, s.popComponent(label))',
      '    }',
      '}',
    ].join('\n'),
  },
  zig: {
    headline: 'Iterative Tarjan SCC using an explicit heap stack so deep chains never overflow.',
    note: 'ArchUnitZig stores the current vertex and next neighbor in each frame. A child frame takes the place of a recursive call, and popping the frame propagates the lowlink to its parent.',
    filename: 'src/common/projection/cycles/tarjan.zig',
    code: [
      'while (frames.items.len != 0) {',
      '    const frame_index = frames.items.len - 1;',
      '    const vertex = frames.items[frame_index].vertex;',
      '    if (!frames.items[frame_index].entered) {',
      '        indices[vertex] = next_index;',
      '        lowlinks[vertex] = next_index;',
      '        next_index += 1;',
      '        try vertex_stack.append(allocator, vertex);',
      '        on_stack[vertex] = true;',
      '        frames.items[frame_index].entered = true;',
      '    }',
      '    var descended = false;',
      '    const neighbours = adjacency.neighbours(vertex);',
      '    while (frames.items[frame_index].next_neighbour < neighbours.len) {',
      '        const neighbour = neighbours[frames.items[frame_index].next_neighbour];',
      '        frames.items[frame_index].next_neighbour += 1;',
      '        if (neighbour < lower_bound) continue;',
      '        if (indices[neighbour] == unvisited) {',
      '            try frames.append(allocator, .{ .vertex = neighbour, .parent = vertex });',
      '            descended = true;',
      '            break;',
      '        }',
      '        if (on_stack[neighbour]) {',
      '            lowlinks[vertex] = @min(lowlinks[vertex], indices[neighbour]);',
      '        }',
      '    }',
      '    if (descended) continue;',
      '',
      '    const finished = frames.pop().?;',
      '    if (finished.parent) |parent| {',
      '        lowlinks[parent] = @min(lowlinks[parent], lowlinks[finished.vertex]);',
      '    }',
      '    if (lowlinks[finished.vertex] == indices[finished.vertex]) {',
      '        try extractComponent(allocator, &components, &vertex_stack, on_stack, finished.vertex);',
      '    }',
      '}',
    ].join('\n'),
  },
};

export const testBoundaryByLanguage: Record<WalkthroughLanguageId, LanguageTestBoundary> = {
  dotnet: dotnet.test,
  java: java.test,
  php: php.test,
  typescript: {
    runnerSummary:
      'rule.check() resolves Promise<Violation[]>. Jest, Vitest, and Jasmine adapters turn non-empty findings into formatted matcher failures via toPassAsync().',
    filename: 'src/testing/jest/jest-adapter.ts',
    code: [
      'expect.extend({',
      '  async toPassAsync(checkable, options) {',
      '    const violations = await checkable.check(options);',
      '    const testViolations = violations.map((v) => ViolationFactory.from(v));',
      '    return ResultFactory.result(Boolean(this.isNot), testViolations);',
      '  },',
      '});',
    ].join('\n'),
    sampleFailure: [
      'FAIL architecture.test.ts',
      '  × keeps UI independent from database code',
      '',
      '  Violation found: src/ui/ui.ts -> src/db/db.ts',
      '  Rule: files in folder "src/ui/**" should not depend on files in folder "src/db/**"',
      '  Evidence: import { startDb } from "../db/db" (value, named)',
    ].join('\n'),
  },
  python: {
    runnerSummary:
      'rule.check() returns list[Violation]. assert_passes() formats every finding together with the optional because_reason and raises a standard AssertionError.',
    filename: 'src/archunitpython/testing/assertion.py',
    code: [
      'def assert_passes(checkable, options=None):',
      '    violations = checkable.check(options)',
      '    if violations:',
      '        because = getattr(checkable, "because_reason", None)',
      '        raise AssertionError(format_violations(violations, because=because))',
    ].join('\n'),
    sampleFailure: [
      'FAILED test_architecture.py::test_ui_does_not_depend_on_db',
      'AssertionError: Architecture rule failed (1 violation)',
      '  Because: UI code must not own persistence',
      '  1. src/ui/view.py -> src/db/session.py (relative)',
    ].join('\n'),
  },
  rust: {
    runnerSummary:
      'assert_passes! checks a rule and passes its description to ResultFactory. The failure explains the rule and points to the exact reference to change.',
    filename: 'src/testing/assert_passes.rs',
    code: [
      'fn evaluate_assertion_with_options<R>(',
      '    rule: &R,',
      '    check_options: &CheckOptions,',
      '    result_options: &TestResultOptions,',
      ') -> TestResult',
      'where',
      '    R: Checkable + ?Sized,',
      '{',
      '    match rule.check_with(check_options) {',
      '        Ok(violations) => ResultFactory::from_described_violations(',
      '            rule.rule_description().as_ref(),',
      '            &violations,',
      '            result_options,',
      '        ),',
      '        Err(error) => ResultFactory::from_error_with_options(&error, result_options),',
      '    }',
      '}',
    ].join('\n'),
    sampleFailure: [
      'Found 1 architecture violation:',
      '',
      "Rule:     files in path 'src/api/**' should not depend on files in path 'src/database/**'",
      'Because:  handlers must go through the application layer',
      "Compiled: 'src/api/**' = /\\A(?:src/api(?:/.*)?)\\z/",
      "          'src/database/**' = /\\A(?:src/database(?:/.*)?)\\z/",
      '',
      "  1. File 'src/api/handler.rs' depends on forbidden file 'src/database/pool.rs'.",
      '     src/api/handler.rs:1:19 -> src/database/pool.rs   crate::database::pool::get',
    ].join('\n'),
  },
  ruby: {
    runnerSummary:
      'rule.check returns structured Violation values. RSpec installs expect(rule).to pass, Minitest adds assertions, and ArchUnit.assert_passes(rule) works anywhere.',
    filename: 'lib/archunit/testing/rspec_adapter.rb',
    code: [
      'class RSpecPassMatcher',
      '  def matches?(rule)',
      '    @result = ArchUnit::Testing.result_for(rule, @options, expected_to_pass: true)',
      '    @result.passed?',
      '  end',
      '',
      '  def failure_message',
      '    @result.message',
      '  end',
      'end',
    ].join('\n'),
    sampleFailure: [
      'Failures:',
      '  1) architecture keeps API away from database code',
      '     Found 1 architecture violation:',
      '       1. app/api/orders_controller.rb -> app/database/order_repo.rb [require_relative]',
    ].join('\n'),
  },
  go: {
    runnerSummary:
      'AssertPasses reports a failed rule through t.Error. The report includes the reason from Because(), the offending import, and its location. Other tests can continue running.',
    filename: 'archtest/assert_passes.go',
    code: [
      'func AssertPasses(t TestingT, rule fluentapi.Checkable, options *AssertOptions) {',
      '    if marked, ok := t.(helper); ok {',
      '        marked.Helper()',
      '    }',
      '    if failure, _ := judge(rule, options, true); failure != "" {',
      '        t.Error(failure)',
      '    }',
      '}',
    ].join('\n'),
    sampleFailure: [
      '--- FAIL: TestApiDoesNotTouchDatabase (0.03s)',
      '    architecture_test.go:15:',
      '        Rule:     project files, path without filename matches "internal/api/**", should not, depend on files, path without filename matches "internal/db/**"',
      '        Because:  the service layer checks permissions before database access',
      '        Compiled: "internal/api/**" = /^(?:internal/api(?:/.*)?)$/',
      '                  "internal/db/**" = /^(?:internal/db(?:/.*)?)$/',
      '',
      '        1 violation:',
      '          1. internal/api/handler.go:3:8 → internal/db/conn.go   import "example.com/app/internal/db"',
    ].join('\n'),
  },
  zig: {
    runnerSummary:
      'expectPasses checks the rule, reports each offending import, and returns error.ArchitectureViolation. The test helper releases the violation list and description on every exit path.',
    filename: 'src/testing/native.zig',
    code: [
      'fn expectPassesImpl(rule: anytype, options: AssertionOptions) anyerror!void {',
      '    var violations = try rule.check(options.check);',
      '    defer violations.deinit(options.check.allocator);',
      '    const sentence = try rule.description(options.check.allocator);',
      '    defer options.check.allocator.free(sentence);',
      '    return enforceResult(',
      '        &.{.{ .violations = violations.items(), .rule_sentence = sentence }},',
      '        sentence,',
      '        options,',
      '    );',
      '}',
    ].join('\n'),
    sampleFailure: [
      'Architecture rule failed with 1 violation:',
      '',
      '1. File dependency violation',
      '   Rule: project files, in path "src/api/**", should not depend on files, in path "src/storage/**"',
      '   File: src/api/handler.zig',
      '   Reason: depends on forbidden internal files',
      '   Imports:',
      '     - src/api/handler.zig:1:12 -> src/storage/store.zig [zig_file]',
    ].join('\n'),
  },
};

export const tarjanSimulationSteps: TarjanSimulationStep[] = [
  {
    step: 1,
    phase: 'Input graph',
    title: 'Five project files, five directed dependencies',
    plain:
      'Start with the projected internal dependency graph. Three files (auth, session, token) unknowingly depend on each other in a loop, while session also calls logger, which calls config.',
    technical:
      'Input: V = {auth, session, token, logger, config}, E = {auth->session, session->token, token->auth, session->logger, logger->config}. Every vertex starts unvisited (index = -1).',
    stack: [],
    activeNodes: [],
    sccNodes: [],
    prunedNodes: [],
    highlightEdges: [],
    cycleEdges: [],
    indices: {
      auth: 'unvisited',
      session: 'unvisited',
      token: 'unvisited',
      logger: 'unvisited',
      config: 'unvisited',
    },
  },
  {
    step: 2,
    phase: 'Tarjan DFS',
    title: 'Depth-first search assigns discovery index and lowlink',
    plain:
      'Tarjan walks forward from auth to session to token, numbering each node in visit order and pushing it onto the active stack.',
    technical:
      'auth gets (0, 0), session gets (1, 1), token gets (2, 2). Stack = [auth, session, token]. Each node’s lowlink tracks the smallest discovery index reachable from its subtree.',
    stack: ['auth', 'session', 'token'],
    activeNodes: ['auth', 'session', 'token'],
    sccNodes: [],
    prunedNodes: [],
    highlightEdges: ['auth-session', 'session-token'],
    cycleEdges: [],
    indices: {
      auth: 'idx 0 / low 0',
      session: 'idx 1 / low 1',
      token: 'idx 2 / low 2',
      logger: 'unvisited',
      config: 'unvisited',
    },
  },
  {
    step: 3,
    phase: 'Back-edge detected',
    title: 'token -> auth hits an active stack node and lowers lowlink to 0',
    plain:
      'From token, Tarjan follows the import back to auth. Because auth is still on the active DFS stack, this edge closes a feedback loop!',
    technical:
      'auth is onStack with index 0, so token.lowlink becomes min(2, 0) = 0. Unwinding back to session lowers session.lowlink to min(1, 0) = 0 as well.',
    stack: ['auth', 'session', 'token'],
    activeNodes: ['token', 'auth'],
    sccNodes: [],
    prunedNodes: [],
    highlightEdges: ['auth-session', 'session-token', 'token-auth'],
    cycleEdges: ['token-auth'],
    indices: {
      auth: 'idx 0 / low 0',
      session: 'idx 1 / low 0',
      token: 'idx 2 / low 0',
      logger: 'unvisited',
      config: 'unvisited',
    },
  },
  {
    step: 4,
    phase: 'Tarjan pruning',
    title: 'Acyclic tail nodes pop as singletons and are discarded immediately',
    plain:
      'Continuing from session, Tarjan visits logger and config. Neither has any path back to earlier nodes, so each closes its own 1-node component and is eliminated from cycle search.',
    technical:
      'config has idx 4 == low 4 -> pop SCC {config} (size 1, discard). logger has idx 3 == low 3 -> pop SCC {logger} (size 1, discard). Only {auth, session, token} survives with size 3.',
    stack: ['auth', 'session', 'token'],
    activeNodes: ['logger', 'config'],
    sccNodes: ['auth', 'session', 'token'],
    prunedNodes: ['logger', 'config'],
    highlightEdges: ['session-logger', 'logger-config'],
    cycleEdges: [],
    indices: {
      auth: 'idx 0 / low 0',
      session: 'idx 1 / low 0',
      token: 'idx 2 / low 0',
      logger: 'SCC {logger}',
      config: 'SCC {config}',
    },
  },
  {
    step: 5,
    phase: 'Johnson enumeration',
    title: 'Johnson walks the surviving SCC to emit each simple cycle exactly once',
    plain:
      'Running only inside {auth, session, token}, Johnson starts from the alphabetically smallest node (auth) and traces the complete elementary circuit without duplicate rotations.',
    technical:
      'Starting at s = auth: stack pushes auth -> session -> token -> auth. Because search restricts vertices to >= s, rotations (session->token->auth->session) are impossible by construction.',
    stack: ['auth', 'session', 'token', 'auth'],
    activeNodes: ['auth', 'session', 'token'],
    sccNodes: ['auth', 'session', 'token'],
    prunedNodes: ['logger', 'config'],
    highlightEdges: [],
    cycleEdges: ['auth-session', 'session-token', 'token-auth'],
    indices: {
      auth: 'start (0)',
      session: 'visited (1)',
      token: 'visited (2)',
      logger: 'pruned',
      config: 'pruned',
    },
  },
  {
    step: 6,
    phase: 'Structured verdict',
    title: 'One canonical CycleViolation returned with exact source evidence',
    plain:
      'ArchUnit maps the integer cycle back to concrete file paths and preserves the exact import lines behind each arrow, giving your developer or coding agent an unmistakable fix list.',
    technical:
      'Output: CycleViolation([auth.ts -> session.ts, session.ts -> token.ts, token.ts -> auth.ts]). logger.ts and config.ts never appear in the failure report.',
    stack: [],
    activeNodes: [],
    sccNodes: ['auth', 'session', 'token'],
    prunedNodes: ['logger', 'config'],
    highlightEdges: [],
    cycleEdges: ['auth-session', 'session-token', 'token-auth'],
    indices: {
      auth: 'in cycle',
      session: 'in cycle',
      token: 'in cycle',
      logger: 'clean',
      config: 'clean',
    },
  },
];

export const realTrace: TraceLogLine[] = [
  { level: 'info', text: '[INFO] Starting architecture rule check: Dependency check: 1 filters' },
  {
    level: 'info',
    text: '[INFO] Using TypeScript config file: <repo>/test/layered-arch/layered-arch-1/tsconfig.json',
  },
  { level: 'info', text: '[INFO] TypeScript program created with 199 source files' },
  { level: 'debug', text: '[DEBUG] Project source files: 2' },
  { level: 'debug', text: '[DEBUG] Node modules files: 197' },
  { level: 'debug', text: '[DEBUG] Processing file 1/2: src/db/db.ts' },
  { level: 'debug', text: '[DEBUG] Processing file 2/2: src/ui/ui.ts' },
  { level: 'debug', text: '[DEBUG] Processing import: "../db/db" in src/ui/ui.ts' },
  { level: 'debug', text: '[DEBUG] Resolved "../db/db" to: src/db/db.ts (external: false)' },
  { level: 'info', text: '[INFO] Import analysis completed:' },
  { level: 'info', text: '[INFO]   - Total edges found: 132' },
  { level: 'info', text: '[INFO]   - Files processed: 2' },
  { level: 'info', text: '[INFO] Graph extraction completed with 132 edges' },
  { level: 'debug', text: '[DEBUG] Analyzing dependencies across 124 edges' },
  { level: 'info', text: '[INFO] Found edge: From src/ui/ui.ts to src/db/db.ts' },
  {
    level: 'warn',
    text: '[WARN] Violation found: Dependency violation: {"dependency":{"sourceLabel":"src/ui/ui.ts","targetLabel":"src/db/db.ts","cumulatedEdges":[{"source":"src/ui/ui.ts","target":"src/db/db.ts","external":false,"importKinds":["value","named"]}]},"isNegated":true}',
  },
  {
    level: 'warn',
    text: '[WARN] Completed architecture rule check: Dependency check: 1 filters (1 violations)',
  },
];
