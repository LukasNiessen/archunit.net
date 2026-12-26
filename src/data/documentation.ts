export interface DocumentationTopic {
  title: string;
  summary: string;
  points: string[];
}

export interface ProjectDocumentation {
  introduction: string;
  topics: DocumentationTopic[];
}

export const documentationBySlug: Record<string, ProjectDocumentation> = {
  typescript: {
    introduction:
      'ArchUnitTS follows the TypeScript project your compiler already knows, then exposes focused rules, metrics, and graph reports through a fluent API. These are the parts most teams use after the first boundary test.',
    topics: [
      {
        title: 'Select the code that carries the rule',
        summary:
          'Start from projectFiles(), then narrow the subject by filename, folder, or full path. String globs and regular expressions are supported, and repeated selectors narrow the same population.',
        points: [
          'withName() matches only the filename; inFolder() excludes the filename; inPath() sees the complete project-relative path.',
          'The extractor follows tsconfig settings, path aliases and project references. Set extendedDependencies: true to check re-exports and literal import() and require() calls as well.',
          'Use expect(rule).toPassAsync() in Jest or Vitest with globals enabled. Jasmine uses expectAsync(rule).toPassAsync(). Other runners can call rule.check().',
        ],
      },
      {
        title: 'Move from imports to architecture',
        summary:
          'Rules can prohibit a dependency direction, detect circular imports, name layers, cut the project into slices, or compare the graph with a PlantUML component diagram.',
        points: [
          'Add because() to explain the boundary. When a forbidden import fails the test, developers and coding agents see the reason and the source location together.',
          'Graph queries can focus on a pattern, follow reachable dependencies, find dependants, or collapse nodes to a folder depth.',
          'DOT, Mermaid, D2, CSV, JSON, and standalone HTML render the same graph snapshot for different review workflows.',
        ],
      },
      {
        title: 'Set limits on size and coupling',
        summary:
          'The metrics API adds file size, declarations, cohesion, coupling, instability, and distance-from-main-sequence constraints to binary dependency rules.',
        points: [
          'Count rules cover lines, statements, methods, fields, classes, interfaces, functions, and imports.',
          'LCOM variants make class cohesion testable, while distance metrics expose abstractness and outgoing-versus-incoming coupling.',
          'Custom predicates and custom metrics keep project-specific decisions inside the same reporting and test integration layer.',
        ],
      },
    ],
  },
  python: {
    introduction:
      'ArchUnitPython analyzes source without importing the target application. It turns ordinary Python modules into a dependency graph, preserves useful import context, and lets pytest, unittest, or any caller assert on structured violations.',
    topics: [
      {
        title: 'Analyze Python without executing it',
        summary:
          'Pass the directory containing your top-level packages to project_files() or project_layers(). For src/app with imports starting at app, use src. The default is the working directory.',
        points: [
          '.archignore augments safe defaults for virtual environments, caches, builds, generated code, and project-specific exclusions.',
          'Literal importlib.import_module() and __import__() calls count by default. CheckOptions(extended_dependencies=True) also catches aliased and relative literal imports and attribute chains through imported names.',
          'TYPE_CHECKING and conditional ImportError paths retain their import kind, and scoped ignore comments can remove known compatibility edges.',
        ],
      },
      {
        title: 'Express files, layers, and slices',
        summary:
          'File rules check naming, placement, cycles, internal dependencies, external dependencies, or a custom predicate. Layer and slice rules project the same graph into larger architectural units.',
        points: [
          'Named layers support allowlists and blocklists, including sealed layers that may not depend on another named layer.',
          'Slices derive names from paths or regular expressions and can enforce an allowed component diagram.',
          'Use in_path() or defined_by() for a pattern such as app/domain/**. Folder selectors strip the filename, so a trailing slash can miss files directly in that directory.',
        ],
      },
      {
        title: 'Set thresholds from evidence',
        summary:
          'Metric comparisons are exact and evaluate each selected file or class independently. The practical starting point is the current project baseline, tightened deliberately over time.',
        points: [
          'Use strict or inclusive comparisons explicitly, such as should_be_below() versus should_be_below_or_equal().',
          'Count, LCOM, coupling, instability, abstractness, and main-sequence distance cover both local size and graph-level design pressure.',
          'Add because() to explain the threshold. For dependency failures, assert_passes() also shows the offending import and its location when available.',
        ],
      },
    ],
  },
  dotnet: {
    introduction:
      'Install the ArchUnit package in a .NET 10 test project and import ArchUnitSharp and ArchUnitSharp.Testing. Your test suite can then check dependencies across the solution, including projects that target earlier versions of .NET.',
    topics: [
      {
        title: 'Find the code behind a dependency',
        summary:
          'Roslyn connects each use of a type or member to its declaration. A fully qualified reference counts, while an unused using directive adds no dependency.',
        points: [
          'Project.ProjectFiles() looks up the directory tree for a .sln or .slnx file, falling back to the nearest .csproj.',
          'ProjectLocator.Locate(path) lets you choose where the search starts.',
          'Restore packages before analysis so Roslyn can resolve package references. Graph.Diagnostics lists gaps in the analysis.',
        ],
      },
      {
        title: 'Choose the boundary you want to test',
        summary:
          'Start with a folder rule for one dependency. Use named layers or feature slices when the same decision applies across several folders.',
        points: [
          'InFolder("src/Domain/**") includes nested folders. InPath() matches the full path including the filename.',
          'Project.Layers() defines which layers may depend on one another. Project.Slices() can compare feature dependencies with a PlantUML diagram.',
          'Project.Metrics() can limit the number of methods or nonblank lines in each selected file.',
        ],
      },
      {
        title: 'Run the checks with dotnet test',
        summary:
          'End a rule with AssertPasses() to fail an xUnit, NUnit, or MSTest test. The NuGet package includes the assertions for all three runners.',
        points: [
          'A dependency failure names both files. A cycle failure shows the complete loop.',
          'A selection that matches no files fails by default, so a renamed folder cannot silently disable the check.',
          'Call Check() to inspect individual violations or Project.Graph().ToMermaid() to visualize the dependencies.',
        ],
      },
    ],
  },
  ruby: {
    introduction:
      'ArchUnitRuby uses Prism for static analysis, so architecture checks do not boot the Rails application or execute gem code. It resolves common Ruby loading forms while staying explicit about dynamic behavior it cannot know safely.',
    topics: [
      {
        title: 'Understand Ruby loading statically',
        summary:
          'require, require_relative, autoload, and load calls become typed graph edges with normalized project-relative paths.',
        points: [
          'Standard-library and gem dependencies retain the module name written in source.',
          'Multiple-gem repositories contribute adjacent lib directories from gemspec locations without evaluating the gemspecs.',
          'Enable rails_associations to follow explicit class_name values on supported Rails associations. Dynamic names may remain unresolved.',
        ],
      },
      {
        title: 'Guard Rails and Ruby boundaries',
        summary:
          'File, layer, and slice rules cover dependency direction, cycles, naming, placement, diagrams, and modular-monolith boundaries.',
        points: [
          'RSpec and Minitest helpers format the same underlying violation objects.',
          'PlantUML conformance connects a component diagram to the dependencies present in source.',
          'Select files by the classes they declare, check method signatures, or forbid specific calls in a layer.',
        ],
      },
      {
        title: 'Inspect the graph and metrics',
        summary:
          'Graph reports and count, cohesion, coupling, and distance measures make architectural pressure visible before a hard boundary breaks.',
        points: [
          'Graph caching includes normalized load-path choices, so equivalent checks reuse extraction work.',
          'Per-check logging can write to an IO stream or timestamped files without a global logger.',
          'Save a CLI baseline to flag new violations while the team works through existing ones.',
        ],
      },
    ],
  },
  rust: {
    introduction:
      'ArchUnitRust follows Cargo workspace and module semantics, then applies the shared ArchUnit vocabulary through Rust-native ownership, immutable builders, and structured results.',
    topics: [
      {
        title: 'Extract Rust-specific dependency evidence',
        summary:
          'ArchUnitRust resolves use, pub use, extern crate, mod declarations, and qualified paths. It also checks paths written inside macros and attributes.',
        points: [
          'Cargo packages and workspace sources are discovered with project-relative identifiers and memoized extraction.',
          'Parallel edges keep their import kinds so structural module ownership can be distinguished from executable dependencies.',
          'Scoped archunit ignore comments omit a known path without suppressing unrelated evidence from the same file.',
        ],
      },
      {
        title: 'Write rules as ordinary Rust tests',
        summary:
          'File, layer, slice, metric, and graph builders produce Checkable values consumed by assertion macros or framework-neutral result handling.',
        points: [
          'A cycle check shows a shortest cycle through every affected file. It can ignore mod and pub use edges while retaining direct references.',
          'Layer policies and slices model architectural ownership above individual modules.',
          'Use because() to explain a rule. The failure shows the reason and the file, line, and column of each offending reference.',
        ],
      },
      {
        title: 'Keep evidence deterministic',
        summary:
          'Offline graph and metrics reports are designed to produce stable artifacts that can be reviewed beside code.',
        points: [
          'A check can bypass the shared graph cache without clearing it for other tests in the same process.',
          'An empty selection fails by default, so a renamed folder cannot silently disable a rule.',
          'The stable 1.x crate supports Rust 1.85 or newer. Run cargo test --test architecture for the first example or cargo test --workspace for the full suite.',
        ],
      },
    ],
  },
  zig: {
    introduction:
      'ArchUnitZig parses source with Zig 0.16.0 and uses explicit compilation unit information to resolve imports. It reads the project without running its build script during analysis.',
    topics: [
      {
        title: 'Classify more than Zig source imports',
        summary:
          'Literal @import, @embedFile, @cImport, and @cInclude references retain target class, availability, import kind, and source location.',
        points: [
          'Relative Zig and ZON files can remain project-owned, while std, builtin, and unresolved aliases stay external and visible.',
          'CompilationUnitOverride maps named imports and root for each library, executable, or test without pretending to understand arbitrary build scripts.',
          'Strict parsing rejects malformed source; permissive parsing returns diagnostics without partial edges from that file.',
        ],
      },
      {
        title: 'Keep packages distinct in a workspace',
        summary:
          'Single packages, explicit workspace lists, and discovered build.zig.zon packages use qualified identifiers so equal paths in different packages cannot collapse.',
        points: [
          'Workspace and package .archignore files apply at their documented scope and participate in graph cache identity.',
          'Symlink, cache, output, VCS, documentation, and dependency trees are not followed during discovery.',
          'Every extraction option that changes the graph is included in the cache key.',
        ],
      },
      {
        title: 'Evaluate and report with owned data',
        summary:
          'File, layer, slice, metric, and graph modules return owned violations or artifacts with explicit error context.',
        points: [
          'Architecture disagreements are values; invalid selectors are user errors; parsing, I/O, and allocation failures are technical errors.',
          'assertAllPass combines heterogeneous rules without losing the rule sentence behind each finding.',
          'Use Zig 0.16.0 with the stable v1.0.0 archive. In build.zig, add the archunit import to your test module and run zig build test from the project root.',
        ],
      },
    ],
  },
  go: {
    introduction:
      'ArchUnitGo uses the Go toolchain to discover files in the active build. It turns imports into a graph, checks each rule, and reports violations through the standard testing package.',
    topics: [
      {
        title: 'Keep Go knowledge at the extraction edge',
        summary:
          'The nearest go.mod defines the project, Go analysis packages resolve imports, and build tags determine the production source set.',
        points: [
          'Project-relative forward-slash identifiers keep rules stable across operating systems.',
          'Every file receives a self-edge so an isolated file still exists as a graph node.',
          'Extraction is memoized per process and can include test files or alternate build constraints through CheckOptions.',
        ],
      },
      {
        title: 'Project one graph into useful questions',
        summary:
          'Files, layers, slices, metrics, and graph reports reuse the same labels and edges while adding their own selectors and violation types.',
        points: [
          'Layer allowlists and blocklists report one architectural relationship with the concrete imports that prove it.',
          'Slice names are cut from path captures, while graph queries can focus, traverse, or collapse before rendering.',
          'Check returns structured violations and a separate error if analysis could not run.',
        ],
      },
      {
        title: 'Refuse accidental green tests',
        summary:
          'A rule selecting no files yields an EmptyTestViolation by default, and empty graph or report terminals return a named error.',
        points: [
          'Set AllowEmptyTests only when an empty scope is intentional.',
          'Selectors expose inspection methods so teams can see the files, layers, or slices a pattern actually matched.',
          'Call Because() to explain a boundary. A failing go test shows the reason, the import as written, and its line and column.',
        ],
      },
    ],
  },
  java: {
    introduction:
      'ArchUnitJava 1.0.0 is available on Maven Central. It checks compiled classes and JARs against your architecture rules and reports the dependencies behind each failure to JUnit and CI.',
    topics: [
      {
        title: 'Import compiled Java without loading it',
        summary:
          'Point the importer at class directories, classpaths, or ordinary and multi-release JARs after the target project has compiled.',
        points: [
          'The JDK Class-File API reads bytecode without loading or initializing the application classes.',
          'The tested corpus covers javac bytecode from Java 8 through Java 25 while the analyzer itself runs on JDK 25.',
          'External references are retained. The dependency policy decides whether to ignore them, treat them as non-matches, or fail the check.',
        ],
      },
      {
        title: 'Define boundaries and cycle checks',
        summary:
          'Use archunitjava.properties to check dependencies and cycles across types or packages. The Java API adds member, layer, slice, and module rules.',
        points: [
          'Set kind=cycles and select the origins to check. Only the selected types or packages participate in the cycle search.',
          'Empty selections fail by default, and incomplete analysis is distinct from a passing or failing architecture policy.',
          'Reviewed baselines let an established codebase reject new findings while existing architecture debt is removed deliberately.',
        ],
      },
      {
        title: 'Integrate with JUnit and delivery systems',
        summary:
          'Call CliRunner from a JUnit Jupiter test or use ArchitectureAssertions with a Java rule. An optional JUnit Platform engine discovers methods marked with @ArchitectureTest.',
        points: [
          'Add io.github.tristankruse:archunitjava:1.0.0 as a test dependency from Maven Central.',
          'Render findings as console text, canonical JSON, SARIF, or JUnit XML and dependency graphs as DOT, Mermaid, D2, CSV, JSON, or standalone HTML.',
          'The CLI returns 5 for policy violations, 4 for analysis errors, and 0 when all checks pass. Include the report in your assertion so failures show the relevant evidence.',
        ],
      },
    ],
  },
  php: {
    introduction:
      'Install archunit/archunit as a Composer development dependency. ArchUnitPHP reads the autoload settings and PHP source to check architecture rules without starting your application.',
    topics: [
      {
        title: 'Start from composer.json',
        summary:
          'ArchUnit::files() finds the nearest Composer project. Pass a directory to select a specific project in a larger repository.',
        points: [
          'Composer PSR-4, PSR-0, classmap, and files entries define the source roots.',
          'The parser follows includes with known paths and distinguishes installed packages, PHP core, and extensions.',
          'Dynamic class names can leave dependencies unresolved. Strict mode fails checks with unresolved evidence by default.',
        ],
      },
      {
        title: 'Describe a boundary in PHP',
        summary:
          'Use folder selectors to keep domain code independent of persistence, or express the same policy with PHP types and namespaces.',
        points: [
          'Use because() to put the reason for a rule in the failure message.',
          'File, type, and namespace rules can each check for dependency cycles.',
          'Group code into slices by folder or namespace and compare the dependencies with a PlantUML diagram.',
        ],
      },
      {
        title: 'Run the checks in CI',
        summary:
          'Add the rule to a PHPUnit or Pest test and run vendor/bin/phpunit or vendor/bin/pest with your usual suite.',
        points: [
          'Use ArchitectureConstraint with PHPUnit 12 assertions or Pest 4 expectations.',
          'ArchAssert::passes() works in a plain PHP script. Call check() on the rule to inspect the violations yourself.',
          'Export an offline HTML report with the dependency graph, architecture checks, and metrics for review.',
        ],
      },
    ],
  },
};
