export interface DeepDiveMetricBar {
  label: string;
  valueLabel: string;
  percent: number;
  tone: 'accent' | 'good' | 'warn';
  detail: string;
}

export interface DeepDiveComparisonRow {
  label: string;
  values: string[];
}

export interface DeepDiveSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    label: string;
    body: string;
  };
  code?: {
    filename: string;
    language: string;
    caption: string;
    source: string;
  };
  table?: {
    headers: string[];
    rows: DeepDiveComparisonRow[];
  };
  bars?: {
    title: string;
    subtitle: string;
    items: DeepDiveMetricBar[];
  };
}

export interface HowItWorksDeepDiveArticle {
  slug: string;
  kicker: string;
  title: string;
  shortTitle: string;
  summary: string;
  cardDescription: string;
  readingTime: string;
  keyTakeaways: string[];
  sections: DeepDiveSection[];
}

export const deepDiveArticles: HowItWorksDeepDiveArticle[] = [
  {
    slug: 'caching-and-performance',
    kicker: 'Deep dive 01 / Performance',
    title: 'Caching, benchmarking, and large-codebase performance',
    shortTitle: 'Caching & performance',
    summary:
      'How the nine libraries reuse analysis across rules, when to refresh cached data, and what benchmarks show on large repositories.',
    cardDescription:
      'See how process-wide graph caches, header-only parsing, defensive cloning, and generation counters keep multi-rule architecture suites fast at scale.',
    readingTime: '7 min read',
    keyTakeaways: [
      'Extracting a dependency graph parses thousands of files; evaluating a rule over the in-memory graph takes milliseconds.',
      'The inputs that identify a cached analysis vary by library, from project roots and exclusions to fingerprints of source files.',
      'Parallel test safety requires distinct primitives per runtime: Promise deduplication in TS, generation-counted RwLock in Rust, defensive slice cloning in Go, and Wyhash + @typeInfo reflection in Zig.',
    ],
    sections: [
      {
        id: 'extraction-vs-evaluation',
        heading: 'Extraction is the expensive half; evaluation is nearly free',
        paragraphs: [
          'A typical architecture test suite does not contain just one rule. A mature repository often runs 20 to 60 rules covering layered boundaries, cycle checks, naming policies, external dependency allowlists, and design metrics.',
          'If every rule re-walked the filesystem, re-invoked the TypeScript compiler or go/packages, and re-parsed every source file from scratch, a 40-rule suite would pay the full extraction cost 40 times. Instead, ArchUnit splits the pipeline sharply: build the raw directed graph once per unique extraction configuration, then run every projection and rule evaluator in memory against that cached graph.',
        ],
        bars: {
          title: 'Measured cold extraction vs. warm cached lookup (ArchUnitRuby 1,000-file corpus)',
          subtitle:
            'Source: ArchUnitRuby benchmark/README.md (median of three fresh processes on 1,000 files, 4,001 graph edges).',
          items: [
            {
              label: 'Cold extraction (before indexed canonicalization)',
              valueLabel: '25.84 s',
              percent: 100,
              tone: 'warn',
              detail: 'Repeated filesystem canonicalization dominated target resolution.',
            },
            {
              label: 'Cold extraction (indexed + cached resolution)',
              valueLabel: '6.39 s',
              percent: 25,
              tone: 'accent',
              detail: '75.3% faster cold pass with identical 4,001-edge graph semantics.',
            },
            {
              label: 'Warm in-process cached lookup (rules 2..N)',
              valueLabel: '6.17 ms',
              percent: 2,
              tone: 'good',
              detail:
                'Every subsequent architecture rule in the same test run skips parsing entirely.',
            },
          ],
        },
      },
      {
        id: 'cache-design-across-languages',
        heading: 'How the nine libraries reuse analysis',
        paragraphs: [
          'A naive global map looks simple until parallel test runners, mutable slices, or newly added extraction options introduce subtle bugs. Each ArchUnit library solves cache soundness using the concurrency and ownership idioms of its own runtime.',
        ],
        table: {
          headers: ['Library', 'Cache structure', 'How reuse works', 'Invalidation'],
          rows: [
            {
              label: 'ArchUnitTS',
              values: [
                'Map<string, Promise<Edge[]>>',
                'Caches the in-flight Promise so concurrent async tests share one compiler run.',
                'clearGraphCache() or { clearCache: true }',
              ],
            },
            {
              label: 'ArchUnitPython',
              values: [
                'dict[GraphCacheKey, Graph]',
                'Key tuple captures canonical root, sorted excludes, and ignore_type_checking_imports.',
                'clear_graph_cache() or CheckOptions(clear_cache=True)',
              ],
            },
            {
              label: 'ArchUnitRust',
              values: [
                'OnceLock<RwLock<GraphCacheState>>',
                'Generation counter prevents a concurrent clear_graph_cache() from being overwritten by an in-flight extraction.',
                'clear_graph_cache() or CheckOptions::with_clear_cache(true)',
              ],
            },
            {
              label: 'ArchUnitRuby',
              values: [
                'Mutex-guarded Hash + per-run resolution cache',
                'Separates graph-affecting options from reporting-only options and instruments every stage via ExtractionProfile.',
                'Extraction.clear_graph_cache or clear_cache: true',
              ],
            },
            {
              label: 'ArchUnitGo',
              values: [
                'sync.Mutex + map[string]Graph',
                'Releases the lock during toolchain extraction, never caches failures, and returns defensive slices.Clone() copies.',
                'ClearGraphCache() or CheckOptions{ClearCache: true}',
              ],
            },
            {
              label: 'ArchUnitZig',
              values: [
                'Atomic Mutex + schema-versioned Wyhash keys',
                'Encodes .archignore fingerprints + compile-time @typeInfo test ensuring every option field is keyed; returns deep clones.',
                'clearGraphCache() or explicit clear_cache flag',
              ],
            },
            {
              label: 'ArchUnit.NET',
              values: [
                'ConcurrentDictionary with lazy graph construction',
                'Concurrent checks share a single extraction. A failed build removes its cache entry.',
                'GraphCache.Clear() or CheckOptions.ClearCache',
              ],
            },
            {
              label: 'ArchUnitJava',
              values: [
                'Optional file-backed SafeAnalysisCache',
                'Readers validate the key and payload digest. Writers use JVM and file locks.',
                'A different input fingerprint selects a new key. Invalid entries are replaced.',
              ],
            },
            {
              label: 'ArchUnitPHP',
              values: [
                'One analysis per context and two recently used entries shared in the process',
                'Each check verifies source, manifests, installed packages and include lookups before reuse.',
                'new CheckOptions(clearGraphCache: true)',
              ],
            },
          ],
        },
      },
      {
        id: 'rust-generation-and-zig-schema',
        heading: 'Two subtle cache bugs prevented by design',
        paragraphs: [
          'First, consider parallel cache clearing. In Rust, thread A might start extracting a graph at generation 1 while thread B mutates a fixture and calls clear_graph_cache() (bumping the generation to 2). When thread A finishes, it compares the generation counter before writing back to the cache and refuses to store stale data.',
          'Second, consider silent cache-key drift. Whenever an engineer adds a new extraction option (such as include_c_imports or build_graph_mode), forgetting to include that field in the cache key would hand a rule the wrong graph. ArchUnitZig prevents this at compile time by reflecting on @typeInfo(ExtractionOptions).struct.fields in its test suite, and ArchUnitGo enforces the same invariant in graph_cache_test.go.',
        ],
        code: {
          filename: 'ArchUnitRust · src/common/extraction/graph_cache.rs',
          language: 'rust',
          caption: 'Generation-guarded concurrent cache write in ArchUnitRust',
          source: [
            'let generation = {',
            '    let cache = graph_cache().read()?;',
            '    if let Some(extraction) = cache.entries.get(&key) {',
            '        return Ok((extraction.clone(), true));',
            '    }',
            '    cache.generation',
            '};',
            '',
            'let extracted = extract_graph_uncached(project, source_options)?;',
            'let mut cache = graph_cache().write()?;',
            'if cache.generation != generation {',
            '    // A concurrent clear_graph_cache() invalidated this snapshot; do not store it.',
            '    return Ok((extracted, false));',
            '}',
            'Ok((cache.entries.entry(key).or_insert(extracted).clone(), false))',
          ].join('\n'),
        },
      },
      {
        id: 'parser-shortcuts-and-diagnostics',
        heading: 'Parser optimizations that matter on large codebases',
        paragraphs: [
          'Caching only accelerates rules 2 through N; the very first cold extraction still needs to be fast enough for local edit-test loops and CI pipelines.',
          'Each language library exploits structural properties of its own toolchain to avoid wasted work. ArchUnitGo passes parser.ImportsOnly | parser.SkipObjectResolution to go/parser so Go never parses function bodies and asks go/packages for NeedName | NeedFiles | NeedModule without running the type checker. ArchUnitPython prunes excluded directories in place inside os.walk() so it never touches thousands of files inside .venv or node_modules. ArchUnitRuby profiles real-world checkouts like Ruby on Rails (3,444 Ruby files, 6,560 literal imports, 9,913 graph edges) to pinpoint where filesystem enumeration, Prism parsing, and feature resolution spend time.',
        ],
        callout: {
          label: 'When tests edit their own fixtures',
          body: 'A new file can change a dependency graph while the test process is still running. In .NET, call GraphCache.Clear() before the next check. PHP verifies source contents on each lookup and also lets you force a rebuild.',
        },
      },
    ],
  },
  {
    slug: 'cycle-detection-internals',
    kicker: 'Deep dive 02 / Graph algorithms',
    title: 'Inside cycle detection: Tarjan, Johnson, and combinatorial bounds',
    shortTitle: 'Cycle detection internals',
    summary:
      'Why naive depth-first search fails on real dependency graphs, how Tarjan’s strongly connected components and Johnson’s circuit enumeration work together, and how ArchUnit handles stack safety and dense cyclic graphs.',
    cardDescription:
      'Explore the two-phase mathematical pipeline behind haveNoCycles(): linear-time Tarjan SCC pruning, Johnson’s blocking map, iterative stacks, and circuit caps.',
    readingTime: '8 min read',
    keyTakeaways: [
      'Naive DFS reports a k-node cycle k separate times and re-explores dead-end subgraphs exponentially.',
      'Tarjan finds all strongly connected components in a single O(|V| + |E|) pass without building a reversed graph.',
      'Johnson runs only inside cyclic SCCs, roots each circuit at its minimum vertex, and uses a blockedOn dependency map to avoid repeated dead ends.',
    ],
    sections: [
      {
        id: 'why-naive-dfs-fails',
        heading: 'Why naive cycle detection breaks on real repositories',
        paragraphs: [
          'At first glance, finding cycles in a directed graph seems simple: start a depth-first search from every node and report a cycle whenever you revisit the starting node. On a 5-file toy repo, that appears to work. On a real codebase, it breaks in two severe ways.',
          'First, duplicate rotations flood the test report: a single 4-file loop A -> B -> C -> D -> A gets discovered four separate times (starting from A, B, C, and D). Second, whenever two paths merge into a large acyclic dead-end region, naive DFS re-walks that entire dead-end region once for every incoming path, causing runtime to explode even when few cycles exist.',
        ],
      },
      {
        id: 'tarjan-single-pass',
        heading: 'Phase 1: Tarjan’s single-pass O(|V| + |E|) component filter',
        paragraphs: [
          'A strongly connected component (SCC) is a maximal set of vertices where every vertex can reach every other vertex. Any edge whose endpoints sit in different SCCs can never belong to a directed cycle. Therefore, decomposing the graph into SCCs immediately discards every acyclic file, every leaf utility, and every strictly layered boundary.',
          'ArchUnit uses Tarjan’s algorithm rather than Kosaraju’s for two engineering reasons: Tarjan requires only one pass over the graph (no memory allocated to build a transposed reverse graph), and when input labels are sorted, Tarjan produces deterministic component output that makes CI failure diffs reproducible.',
        ],
        bullets: [
          'Discovery index: the monotonic integer assigned when DFS first enters vertex v.',
          'Lowlink: the smallest discovery index reachable from v by following tree edges and at most one back-edge to a node currently on the active DFS stack.',
          'Root test: when v finishes and v.lowlink == v.index, v is the root of an SCC; popping the stack down to v extracts the entire component.',
          'Filter rule: any SCC with a single vertex (and no self-edge) cannot participate in a cycle and is dropped before Phase 2.',
        ],
      },
      {
        id: 'iterative-vs-recursive',
        heading: 'Preventing stack overflow on deep dependency chains',
        paragraphs: [
          'Recursive Tarjan is concise and safe in runtimes with growable goroutine stacks (like Go), but deeply layered codebases can create long DFS paths. ArchUnitZig eliminates call-stack recursion completely by storing explicit Frame structs on a heap-allocated ArrayList, guaranteeing deterministic behavior and leak-free error handling even on constrained native stacks.',
        ],
        code: {
          filename: 'ArchUnitZig · src/common/projection/cycles/tarjan.zig',
          language: 'zig',
          caption: 'Iterative DFS frame loop in ArchUnitZig’s Tarjan SCC implementation',
          source: [
            'const Frame = struct {',
            '    vertex: usize,',
            '    parent: ?usize,',
            '    next_neighbour: usize = 0,',
            '    entered: bool = false,',
            '};',
            '',
            'while (frames.items.len != 0) {',
            '    const frame_index = frames.items.len - 1;',
            '    const vertex = frames.items[frame_index].vertex;',
            '    // Advance neighbour cursor; push child Frame instead of recursing on the call stack.',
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
      },
      {
        id: 'johnson-and-bounds',
        heading: 'Phase 2: Johnson’s elementary circuits and combinatorial bounds',
        paragraphs: [
          'ArchUnitGo and ArchUnitPHP use Johnson’s algorithm to enumerate elementary circuits within cyclic components. An elementary circuit closes the loop without repeating any intermediate vertex.',
          'ArchUnitRust reports the shortest cycle through each file involved in a cycle. Two paths may overlap, so removing one dependency and rerunning the test can reveal another loop through the same file.',
          'Johnson solves both problems of naive DFS. By processing start vertices in sorted order and restricting each search to vertices >= start, every cycle is reported once, canonically rooted at its smallest label. By marking a vertex blocked when leaving it without closing a cycle, and recording which neighbours it waits on in blockedOn, Johnson guarantees O((|V| + |E|)(c + 1)) time where c is the number of elementary circuits found.',
        ],
        callout: {
          label: 'Combinatorial reality in tightly tangled legacy modules',
          body: 'Even an optimal algorithm cannot enumerate more circuits than fit in the universe: a 20-node complete clique where every file imports every other file contains more than 10^17 elementary circuits. That is why libraries like ArchUnitGo support bounded circuit enumeration and report truncation honestly rather than hanging CI.',
        },
        code: {
          filename: 'ArchUnitGo · common/projection/cycles/johnson_circuits.go',
          language: 'go',
          caption: 'Bounded Johnson circuit search over shrinking strongly connected subgraphs',
          source: [
            'func johnsonCircuits(component []string, successors map[string][]string, limit int) ([][]string, bool) {',
            '    search := &johnsonSearch{limit: limit}',
            '    for index, start := range component {',
            '        // Shrink to vertices >= start so each circuit is emitted once at its least label.',
            '        strong := strongComponentOf(start, component[index:], successors)',
            '        if len(strong) < 2 {',
            '            continue',
            '        }',
            '        search.begin(start, inducedSuccessors(strong, successors))',
            '        search.circuit(start)',
            '        if search.truncated {',
            '            break',
            '        }',
            '    }',
            '    return search.circuits, !search.truncated',
            '}',
          ].join('\n'),
        },
      },
    ],
  },
  {
    slug: 'cross-language-extraction',
    kicker: 'Deep dive 03 / Polyglot engineering',
    title: 'Cross-language extraction: compilers, ASTs, and framework realities',
    shortTitle: 'Cross-language extraction',
    summary:
      'How ArchUnit reconciles wildly different language runtimes, module systems, and frameworks into one shared directed-graph contract without lying about what static analysis can prove.',
    cardDescription:
      'Compare source and bytecode analysis across TypeScript, Python, Rust, Ruby, Go, Zig, Java, .NET and PHP.',
    readingTime: '8 min read',
    keyTakeaways: [
      'A dependency graph can represent files, types or packages. Each implementation preserves the evidence needed to explain a violation.',
      'Java reads compiled classes. C# uses Roslyn to resolve symbols. PHP combines syntax trees with Composer metadata.',
      'Frameworks like Ruby on Rails, Nx, Django, and multi-project .NET solutions require explicit boundary and path-resolution awareness.',
    ],
    sections: [
      {
        id: 'one-normalized-edge-contract',
        heading: 'One graph model, different kinds of evidence',
        paragraphs: [
          'A rule that keeps the domain independent of the database needs to know which part of the application depends on which other part. The evidence behind that relationship depends on the language.',
          'For example, a PHP import and constructor parameter can point to the same class. Java can find that dependency in the compiled field or method signature. Both let the developer trace a forbidden edge back to the code that created it.',
        ],
        table: {
          headers: [
            'Language',
            'Extractor strategy',
            'Edge target granularity',
            'Exclusions and filters',
          ],
          rows: [
            {
              label: 'TypeScript',
              values: [
                'Compiler API (ts.createProgram + projectReferences)',
                'Root-relative file paths; Nx project graph mode available',
                'Config exclude + extractor constants',
              ],
            },
            {
              label: 'Python',
              values: [
                'Pure stdlib ast.parse() + filesystem resolver',
                'Normalized module/package .py paths + external module names',
                '# archunit: ignore [modules] + .archignore',
              ],
            },
            {
              label: 'Rust',
              values: [
                'cargo metadata + syn AST + LogicalModule tree',
                'Workspace-relative .rs files + Cargo crate names',
                '// archunit: ignore on declaration spans',
              ],
            },
            {
              label: 'Ruby',
              values: [
                'Prism.parse() + .gemspec / load_paths + $LOAD_PATH',
                'Project-relative .rb files + external gem/stdlib features',
                '# archunit: ignore [modules]',
              ],
            },
            {
              label: 'Go',
              values: [
                'go/packages metadata + go/parser (ImportsOnly)',
                'Internal package imports expand to compiled .go files',
                '//archunit:ignore [scope]',
              ],
            },
            {
              label: 'Zig',
              values: [
                'build.zig.zon discovery + std.zig.Ast.parse()',
                'Package/workspace-qualified .zig/.zon files + std/C headers',
                '// archunit: ignore [targets] + .archignore',
              ],
            },
            {
              label: 'Java',
              values: [
                'JDK Class-File API over class directories and JARs',
                'Types, packages and member references',
                '.archignore and import filters',
              ],
            },
            {
              label: 'C# / .NET',
              values: [
                'Roslyn compilation and semantic binding',
                'Source files within and across projects',
                '// archunit: ignore or IgnoreGeneratedCode',
              ],
            },
            {
              label: 'PHP',
              values: [
                'PHP-Parser with Composer autoload metadata',
                'Files, types, namespaces and Composer packages',
                '.archignore or // archunit:ignore <reference-kind> <target>',
              ],
            },
          ],
        },
      },
      {
        id: 'compiler-vs-ast',
        heading: 'Compiler-backed extractors vs. pure syntax extractors',
        paragraphs: [
          'Different ecosystems make different tradeoffs between build-system accuracy and zero-execution safety. TypeScript path aliases and monorepo project references cannot be resolved accurately without consulting tsconfig.json through the TypeScript compiler API. Similarly, Go build tags and vendoring belong to the Go toolchain, so ArchUnitGo queries go/packages for package file membership while avoiding expensive type-checking.',
          'Python, Ruby, Rust and Zig pair syntax parsers with filesystem or manifest information. PHP reads Composer autoload paths and resolves class names against declarations. The resulting graph can distinguish an internal file from a vendor package without booting the application.',
        ],
        callout: {
          label: 'What about bytecode and platform ecosystems like Java and .NET?',
          body: 'ArchUnitJava inspects compiled .class files and JAR archives directly as data without loading or initializing classes on the JVM. ArchUnit.NET analyzes C# projects and .sln/.csproj solutions to guard ASP.NET services and multi-assembly modular monoliths.',
        },
      },
      {
        id: 'framework-realities',
        heading: 'Accounting for real-world frameworks and conventions',
        paragraphs: [
          'Developers rarely ship bare language files in isolation; real production systems live inside opinionated frameworks that shape how modules find each other.',
        ],
        bullets: [
          'Ruby on Rails: Rails applications organize domain code across app/models, app/services, app/controllers, and custom load paths rather than only lib/. ArchUnitRuby supports explicit load_paths and .gemspec discovery while keeping static analysis free from Rails boot overhead.',
          'TypeScript monorepos & Nx: Modern TypeScript codebases spread across referenced tsconfigs, composite packages, and path aliases. ArchUnitTS resolves files across every referenced compiler context and also extracts Nx workspace dependency graphs.',
          'Python typing & Django/FastAPI layouts: Type-only imports guarded by if TYPE_CHECKING: often exist purely for static type checkers without creating runtime circular import crashes. ArchUnitPython classifies them explicitly so teams can choose whether to enforce or ignore type-only edges.',
          'Rust & Zig workspaces: Multi-crate Cargo workspaces and multi-package Zig workspaces qualify internal file identifiers by package so cross-crate and cross-package boundaries stay enforceable in one graph.',
        ],
      },
      {
        id: 'honest-parity',
        heading: 'Conforming behavior without faking parity',
        paragraphs: [
          'A tempting mistake in polyglot developer tools is forcing identical surface features onto every language by guessing at runtime behavior that static text cannot prove. ArchUnit takes the opposite stance: share the mental model (graph, projection, fluent sentence, deterministic violation), adopt each language’s native idioms (async Promises in TS, explicit allocators and defer in Zig, testing.T in Go, RSpec matchers in Ruby), and surface diagnostics honestly whenever static analysis reaches a real boundary.',
        ],
        code: {
          filename: 'ArchUnitTS · src/common/extraction/extract-graph.ts',
          language: 'typescript',
          caption:
            'Fail-closed config boundary: broken referenced tsconfigs throw instead of silently passing',
          source: [
            'const handleConfigError = (message: string, isRootConfig: boolean): void => {',
            '  if (!isRootConfig && options?.ignoreReferencedConfigErrors) {',
            '    logger?.warn(options.logging, `${message}. Skipping referenced config.`);',
            '    return;',
            '  }',
            '  // Fail closed by default so a broken tsconfig never hides violations behind a partial graph.',
            '  throw new TechnicalError(message);',
            '};',
          ].join('\n'),
        },
      },
    ],
  },
];

export const deepDiveBySlug = new Map(deepDiveArticles.map((article) => [article.slug, article]));
