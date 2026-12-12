export type ProjectStatus = 'stable' | 'preview' | 'planned';
export type ProjectLogo = 'typescript' | 'python' | 'go' | 'rust' | 'ruby' | 'java';

export interface ProjectDemo {
  youtubeId: string;
  title: string;
  heading: string;
  description: string;
}

export interface ArcUnitProject {
  slug: string;
  name: string;
  language: string;
  monogram: string;
  repo: string;
  description: string;
  longDescription: string;
  languageOverview: string;
  ecosystemHighlights: string[];
  status: ProjectStatus;
  statusLabel: string;
  accent: string;
  accentSoft: string;
  install: string;
  installLabel: string;
  code: string;
  codeLanguage: string;
  codeFilename: string;
  deepDiveTitle: string;
  deepDiveCopy: string;
  deepDiveCode: string;
  deepDiveFilename: string;
  docsUrl?: string;
  packageUrl?: string;
  packageLabel?: string;
  logo?: ProjectLogo;
  demo?: ProjectDemo;
  features: string[];
  useCases: string[];
  maturityNote: string;
  release: string;
  runtime: string;
  license: string;
}

const github = 'https://github.com/LukasNiessen';
const dragonsecGithub = 'https://github.com/dragonsec-ai';

export const githubRepositoriesUrl =
  'https://github.com/search?q=ArchUnit+user%3ALukasNiessen+org%3Adragonsec-ai&type=repositories';

export const projects: ArcUnitProject[] = [
  {
    slug: 'typescript',
    name: 'ArchUnitTS',
    language: 'TypeScript',
    monogram: 'TS',
    logo: 'typescript',
    repo: github + '/ArchUnitTS',
    description:
      'Architecture tests for TypeScript and JavaScript, from dependency rules to metrics and diagrams.',
    longDescription:
      'Make architecture executable in the same test suite as your application. ArchUnitTS understands modern TypeScript configuration, detects cycles, enforces dependency direction, measures design health, and exports reports for humans and automation.',
    languageOverview:
      'TypeScript adds static types to JavaScript while keeping the same browser and Node.js runtime model. It powers frontend applications built with React, Angular, Vue, and similar frameworks, and it is equally at home in backends built with Express, Fastify, NestJS, and serverless platforms. That range makes explicit dependency boundaries especially valuable.',
    ecosystemHighlights: [
      'Typed JavaScript for browsers and Node.js',
      'React, Angular, Vue, NestJS, Express, and Fastify',
      'Well suited to monorepos and shared packages',
    ],
    status: 'stable',
    statusLabel: 'Production ready',
    accent: '#86e3ff',
    accentSoft: 'rgba(134, 227, 255, 0.14)',
    install: 'npm install --save-dev archunit',
    installLabel: 'npm',
    demo: {
      youtubeId: 'P9ax9rfPrCM',
      title: 'ArchUnitTS architecture test demo',
      heading: 'Watch architecture rules run in TypeScript.',
      description:
        'This silent walkthrough follows ArchUnitTS from a fluent rule to the resulting test feedback. Playback starts muted, loops in place, and keeps standard controls available so you can inspect each step.',
    },
    code: [
      "import { projectFiles } from 'archunit';",
      '',
      "it('keeps the domain independent', async () => {",
      '  const rule = projectFiles()',
      "    .inFolder('src/domain/**')",
      '    .shouldNot()',
      '    .dependOnFiles()',
      "    .inFolder('src/infrastructure/**');",
      '',
      '  await expect(rule).toPassAsync();',
      '});',
    ].join('\n'),
    codeLanguage: 'typescript',
    codeFilename: 'architecture.test.ts',
    deepDiveTitle: 'Catch cycles before they become refactors.',
    deepDiveCopy:
      'A cycle rule scans the selected source graph and reports the complete dependency path. Keep it beside unit tests so a newly introduced loop fails the same pull request that created it.',
    deepDiveCode: [
      "import { projectFiles } from 'archunit';",
      '',
      "it('keeps production code cycle free', async () => {",
      '  const rule = projectFiles()',
      "    .inFolder('src/**')",
      '    .should()',
      '    .haveNoCycles();',
      '',
      '  await expect(rule).toPassAsync();',
      '});',
    ].join('\n'),
    deepDiveFilename: 'cycles.test.ts',
    docsUrl: 'https://lukasniessen.github.io/ArchUnitTS/',
    packageUrl: 'https://www.npmjs.com/package/archunit',
    packageLabel: 'View on npm',
    features: [
      'Cycle and dependency-direction rules',
      'Layer, slice, Nx, and PlantUML policies',
      'Cohesion, coupling, and distance metrics',
      'Jest, Vitest, Jasmine, and runner-neutral APIs',
      'HTML, Mermaid, D2, JSON, CSV, and DOT reports',
      'Modern tsconfig paths and project references',
    ],
    useCases: ['Frontend boundaries', 'Node.js services', 'Nx monorepos', 'Clean architecture'],
    maturityNote:
      'The most mature member of the family, published on npm with a stable fluent API and broad reporting support.',
    release: 'Published package',
    runtime: 'TypeScript & JavaScript',
    license: 'MIT',
  },
  {
    slug: 'python',
    name: 'ArchUnitPython',
    language: 'Python',
    monogram: 'PY',
    logo: 'python',
    repo: github + '/ArchUnitPython',
    description:
      'Zero-runtime-dependency architecture tests for Python projects and any test framework.',
    longDescription:
      'Turn imports and source structure into rules that run beside pytest or unittest. ArchUnitPython checks boundaries, cycles, layers, external dependencies, code metrics, and architecture diagrams without becoming a production dependency.',
    languageOverview:
      'Python is a readable, dynamically typed language used across web services, automation, data engineering, machine learning, and scientific computing. Frameworks such as Django, FastAPI, and Flask make it quick to grow an application, while architecture tests help that speed stay compatible with clear module ownership.',
    ecosystemHighlights: [
      'Web applications, data platforms, automation, and AI',
      'Django, FastAPI, Flask, pytest, and unittest',
      'Dynamic imports analyzed without a runtime dependency',
    ],
    status: 'stable',
    statusLabel: 'Production ready',
    accent: '#ffd66b',
    accentSoft: 'rgba(255, 214, 107, 0.14)',
    install: 'pip install archunitpython',
    installLabel: 'PyPI',
    demo: {
      youtubeId: 'WPnNqbkCWuk',
      title: 'ArchUnitPython architecture test demo',
      heading: 'Watch architecture rules run in Python.',
      description:
        'This silent walkthrough follows an ArchUnitPython rule from its test definition to the resulting architecture feedback. Playback starts muted, loops in place, and keeps standard controls available so you can inspect each step.',
    },
    code: [
      'from archunitpython import project_files, assert_passes',
      '',
      'def test_domain_stays_independent():',
      '    rule = (',
      "        project_files('src/')",
      "        .in_folder('**/domain/**')",
      '        .should_not()',
      '        .depend_on_files()',
      "        .in_folder('**/infrastructure/**')",
      '    )',
      '    assert_passes(rule)',
    ].join('\n'),
    codeLanguage: 'python',
    codeFilename: 'test_architecture.py',
    deepDiveTitle: 'Protect the direction between named layers.',
    deepDiveCopy:
      'Named layers describe the intended flow once, then validate all matching imports together. This is useful for services that grew from a small script into routes, domain logic, and persistence adapters.',
    deepDiveCode: [
      'from archunitpython import layers, assert_passes',
      '',
      'def test_layer_direction():',
      '    rule = (',
      '        layers()',
      "        .layer('API').defined_by('app/api/**')",
      "        .layer('Domain').defined_by('app/domain/**')",
      "        .layer('Data').defined_by('app/data/**')",
      "        .where_layer('Domain')",
      '        .may_not_depend_on_layers("API")',
      '    )',
      '    assert_passes(rule)',
    ].join('\n'),
    deepDiveFilename: 'test_layers.py',
    docsUrl: 'https://lukasniessen.github.io/ArchUnitPython/',
    packageUrl: 'https://pypi.org/project/archunitpython/',
    packageLabel: 'View on PyPI',
    features: [
      'Cycle and internal-dependency rules',
      'Named layers and forbidden external imports',
      'Counting, cohesion, and distance metrics',
      'pytest, unittest, and framework-neutral checks',
      'Ignore files and JSON-configured common rules',
      'Dependency graph snapshots and exports',
    ],
    useCases: ['Django boundaries', 'FastAPI services', 'Data platforms', 'RAG pipelines'],
    maturityNote:
      'Published on PyPI, designed with zero runtime dependencies, and compatible with ordinary Python testing workflows.',
    release: 'Published package',
    runtime: 'Python projects',
    license: 'MIT',
  },
  {
    slug: 'dotnet',
    name: 'ArchUnit.NET',
    language: '.NET',
    monogram: 'C#',
    repo: dragonsecGithub + '/ArchUnitNET',
    description:
      'Architecture rules and reports for C# solutions, with adapters for major .NET test frameworks.',
    longDescription:
      'Analyze C# projects and express boundaries as fluent, testable rules. The alpha includes cycles, dependency policies, naming, presets, baselines, and SARIF or HTML reporting for xUnit, NUnit, MSTest, and framework-neutral use.',
    languageOverview:
      ".NET is Microsoft's cross-platform application runtime and developer platform. C# is its most widely used language, although .NET also supports F# and Visual Basic. Teams use C# and .NET for ASP.NET web APIs, cloud services, desktop applications, games, and large enterprise systems.",
    ecosystemHighlights: [
      'C# is the primary language; .NET is the runtime and platform',
      'ASP.NET, cloud services, desktop software, and games',
      'xUnit, NUnit, and MSTest integration paths',
    ],
    status: 'preview',
    statusLabel: 'Alpha preview',
    accent: '#c9a7ff',
    accentSoft: 'rgba(201, 167, 255, 0.14)',
    install: 'dotnet add package ArchUnit --version 2.4.0-alpha.2',
    installLabel: 'NuGet',
    code: [
      'using ArchUnitNet;',
      'using ArchUnitNet.Testing.XUnit;',
      '',
      '[Fact]',
      'public async Task DomainStaysIndependent()',
      '{',
      '    var rule = ArchUnit.ProjectFiles("./App.csproj")',
      '        .InPath("src/Domain/**")',
      '        .ShouldNot()',
      '        .DependOnFiles()',
      '        .InPath("src/Infrastructure/**");',
      '',
      '    await rule.PassesAsync();',
      '}',
    ].join('\n'),
    codeLanguage: 'csharp',
    codeFilename: 'ArchitectureTests.cs',
    deepDiveTitle: 'Adopt boundaries without stopping delivery.',
    deepDiveCopy:
      'Baselines let an established solution record existing violations and fail only when new ones appear. Teams can then remove old debt deliberately while protecting every improvement.',
    deepDiveCode: [
      'var rule = ArchUnit.ProjectFiles("./Commerce.sln")',
      '    .InPath("src/**")',
      '    .Should()',
      '    .HaveNoCycles();',
      '',
      'var result = await rule.CheckAsync();',
      '',
      'Assert.True(result.Passed, result.Format());',
    ].join('\n'),
    deepDiveFilename: 'CycleRules.cs',
    docsUrl: dragonsecGithub + '/ArchUnitNET/tree/main/docs',
    packageUrl: 'https://www.nuget.org/packages/ArchUnit/',
    packageLabel: 'View on NuGet',
    features: [
      'Cycles, boundaries, naming, and placement rules',
      'xUnit, NUnit, and MSTest adapters',
      'Architecture presets and gradual-adoption baselines',
      'SARIF, JSON, text, and HTML reports',
      'Structured violations for custom assertions',
      'Async and framework-neutral execution',
    ],
    useCases: [
      'ASP.NET services',
      'Modular monoliths',
      'Clean architecture',
      'Legacy modernization',
    ],
    maturityNote:
      'An evaluation-only alpha under active development. APIs and behavior can still change before a stable release.',
    release: '2.4.0-alpha.2',
    runtime: 'C# & .NET',
    license: 'Apache-2.0',
  },
  {
    slug: 'ruby',
    name: 'ArchUnitRuby',
    language: 'Ruby',
    monogram: 'RB',
    logo: 'ruby',
    repo: dragonsecGithub + '/ArchUnitRuby',
    description:
      'Executable architecture rules for Ruby and Rails, with RSpec and Minitest-friendly assertions.',
    longDescription:
      'Build a dependency graph from a Ruby codebase and guard cycles, layers, naming, metrics, slices, and diagrams as ordinary tests. The working prototype ships as the archunit gem and includes source-generated API documentation.',
    languageOverview:
      'Ruby is a dynamic, object-oriented language designed around expressive code and developer happiness. It is best known for Ruby on Rails, but it also powers command-line tools, background workers, APIs, and long-lived business systems. Architecture tests make implicit Rails conventions visible and enforceable.',
    ecosystemHighlights: [
      'Dynamic, object-oriented, and optimized for readable code',
      'Ruby on Rails, Sidekiq, RSpec, and Minitest',
      'Useful for modular monoliths and growing Rails codebases',
    ],
    status: 'preview',
    statusLabel: 'Working preview',
    accent: '#ff8b8b',
    accentSoft: 'rgba(255, 139, 139, 0.14)',
    install: 'gem install archunit',
    installLabel: 'RubyGems',
    demo: {
      youtubeId: 'yMbZWEv8DJA',
      title: 'ArchUnitRuby architecture test demo',
      heading: 'Watch architecture rules run in Ruby.',
      description:
        'This silent walkthrough shows dependency, cycle, and file-size rules in RSpec, from failing tests to fixes. Playback starts muted, loops in place, and keeps standard controls available so you can inspect each step.',
    },
    code: [
      "require 'archunit'",
      '',
      "RSpec.describe 'architecture' do",
      "  it 'keeps API away from persistence' do",
      '    rule = ArchUnit.project_files',
      "      .in_folder('app/api/**')",
      '      .should_not.depend_on_files',
      "      .in_folder('app/database/**')",
      '',
      '    expect(rule).to pass',
      '  end',
      'end',
    ].join('\n'),
    codeLanguage: 'ruby',
    codeFilename: 'architecture_spec.rb',
    deepDiveTitle: 'Detect cycles across a Rails application.',
    deepDiveCopy:
      'A cycle rule checks the selected application files as one directed graph and reports the complete paths that close a loop. Use a layer or slice rule when the decision is about independence between named business domains.',
    deepDiveCode: [
      "require 'archunit'",
      '',
      "rule = ArchUnit.project_files.in_folder('app/**')",
      '  .should.have_no_cycles',
      '',
      'ArchUnit.assert_passes(rule)',
    ].join('\n'),
    deepDiveFilename: 'cycle_spec.rb',
    docsUrl: 'https://dragonsec-ai.github.io/ArchUnitRuby/',
    packageUrl: 'https://rubygems.org/gems/archunit',
    packageLabel: 'View on RubyGems',
    features: [
      'File, layer, and slice dependency rules',
      'RSpec and Minitest integrations',
      'Naming, location, and external-module policies',
      'Metrics and dependency graph reports',
      'PlantUML adherence and exports',
      'Structured violations and custom predicates',
    ],
    useCases: ['Rails applications', 'Ruby services', 'Gems', 'Modular monoliths'],
    maturityNote:
      'Published on RubyGems as version 1.2.0, with RSpec and Minitest integrations for architecture rules in Ruby projects.',
    release: '1.2.0',
    runtime: 'Ruby 3.3+',
    license: 'MIT',
  },
  {
    slug: 'rust',
    name: 'ArchUnitRust',
    language: 'Rust',
    monogram: 'RS',
    logo: 'rust',
    repo: dragonsecGithub + '/ArchUnitRust',
    description:
      'Cargo-native architecture tests with immutable builders and structured, source-backed violations.',
    longDescription:
      'Write architecture policies as regular Rust tests. ArchUnitRust discovers the containing Cargo project, analyzes production targets, and provides file, layer, slice, metric, diagram, and graph APIs with explicit failure boundaries.',
    languageOverview:
      'Rust is a compiled systems language focused on memory safety, predictable performance, and fearless concurrency without a garbage collector. Cargo provides a strong package and workspace model, while architecture rules help larger Rust systems keep crate and module boundaries intentional.',
    ecosystemHighlights: [
      'Memory safety and native performance',
      'Cargo packages, workspaces, libraries, and services',
      'Strong fit for systems, infrastructure, and CLI software',
    ],
    status: 'preview',
    statusLabel: 'Published preview',
    accent: '#ffc29a',
    accentSoft: 'rgba(255, 194, 154, 0.14)',
    install: 'cargo add --dev archunit@0.0.8',
    installLabel: 'Cargo',
    demo: {
      youtubeId: 'LOTMheu2exo',
      title: 'ArchUnitRust architecture test demo',
      heading: 'Watch architecture rules run in Rust.',
      description:
        'This silent walkthrough follows an ArchUnitRust rule from its Cargo-native test definition to the resulting architecture feedback. Playback starts muted, loops in place, and keeps standard controls available so you can inspect each step.',
    },
    code: [
      'use archunit::{assert_passes, project_files};',
      '',
      '#[test]',
      'fn api_does_not_reach_database() {',
      '    let rule = project_files()',
      '        .in_path("src/api/**")',
      '        .should_not()',
      '        .depend_on_files()',
      '        .in_path("src/database/**");',
      '',
      '    assert_passes!(rule);',
      '}',
    ].join('\n'),
    codeLanguage: 'rust',
    codeFilename: 'tests/architecture.rs',
    deepDiveTitle: 'Guard every production target in a workspace.',
    deepDiveCopy:
      'Cargo-native discovery keeps the rule close to the real workspace layout. A single cycle check can cover library and binary targets without teaching a separate tool how the project is built.',
    deepDiveCode: [
      'use archunit::{assert_passes, project_files};',
      '',
      '#[test]',
      'fn production_targets_are_cycle_free() {',
      '    let rule = project_files()',
      '        .in_path("src/**/*.rs")',
      '        .should()',
      '        .have_no_cycles();',
      '',
      '    assert_passes!(rule);',
      '}',
    ].join('\n'),
    deepDiveFilename: 'tests/cycles.rs',
    docsUrl: 'https://dragonsec-ai.github.io/ArchUnitRust/',
    packageUrl: 'https://crates.io/crates/archunit',
    packageLabel: 'View on crates.io',
    features: [
      'Cargo workspace discovery',
      'File, layer, and captured-slice policies',
      'Rust-native metrics and graph reports',
      'PlantUML conformance and export',
      'Structured violations and Checkable rules',
      'Compiled README examples and doctests',
    ],
    useCases: ['Cargo workspaces', 'CLI tools', 'Rust services', 'Systems projects'],
    maturityNote:
      'Published on crates.io as version 0.0.8. The API remains an early pre-1.0 preview while Cargo-native discovery and architecture policies continue to mature.',
    release: '0.0.8 preview',
    runtime: 'Rust 1.85+',
    license: 'MIT',
  },
  {
    slug: 'zig',
    name: 'ArchUnitZig',
    language: 'Zig',
    monogram: 'ZG',
    repo: dragonsecGithub + '/ArchUnitZig',
    description:
      'Allocator-aware architecture checks for Zig projects, compiled as ordinary zig tests.',
    longDescription:
      'ArchUnitZig turns source dependencies into lazy, owned rule values. Its preview includes file boundaries, layers, slices, PlantUML, metrics, graph reports, native test helpers, and explicit memory ownership.',
    languageOverview:
      'Zig is a compiled systems language with explicit memory management, straightforward cross-compilation, and close interoperability with C. Its build system and allocator model keep resource ownership visible, so ArchUnitZig follows the same principle in both analysis and rule lifecycles.',
    ecosystemHighlights: [
      'Explicit allocators and predictable native binaries',
      'Cross-compilation, systems tooling, and C interoperability',
      'Architecture checks compiled as native Zig tests',
    ],
    status: 'preview',
    statusLabel: 'Versioned preview',
    accent: '#ffcf73',
    accentSoft: 'rgba(255, 207, 115, 0.14)',
    install:
      'zig fetch --save-exact=archunit https://github.com/dragonsec-ai/ArchUnitZig/archive/refs/tags/v0.0.2.tar.gz',
    installLabel: 'Zig package',
    demo: {
      youtubeId: '-S7aOLmPi9w',
      title: 'ArchUnitZig architecture test demo',
      heading: 'Watch architecture rules run in Zig.',
      description:
        'This silent walkthrough shows dependency, cycle, and file-size rules as native Zig tests, from failing tests to fixes. Playback starts muted, loops in place, and keeps standard controls available so you can inspect each step.',
    },
    code: [
      'const std = @import("std");',
      'const archunit = @import("archunit");',
      '',
      'test "production files have no cycles" {',
      '    var files = try archunit.files(std.testing.allocator, .{});',
      '    defer files.deinit();',
      '    var scope = try files.inPath(&.{.{ .glob = "src/**/*.zig" }});',
      '    defer scope.deinit();',
      '    var should = try scope.should();',
      '    defer should.deinit();',
      '    var rule = try should.haveNoCycles();',
      '    defer rule.deinit(std.testing.allocator);',
      '    try archunit.expectPasses(&rule, .init(.init(std.testing.allocator, std.testing.io)));',
      '}',
    ].join('\n'),
    codeLanguage: 'zig',
    codeFilename: 'test/architecture.zig',
    deepDiveTitle: 'Make ownership explicit, including in tests.',
    deepDiveCopy:
      'Rule values own their analysis data and expose clear cleanup points. The architecture test remains honest about allocation while still expressing a recognizable dependency policy.',
    deepDiveCode: [
      'test "api does not import storage" {',
      '    var files = try archunit.files(std.testing.allocator, .{});',
      '    defer files.deinit();',
      '',
      '    var api = try files.inPath(&.{.{ .glob = "src/api/**" }});',
      '    defer api.deinit();',
      '    try archunit.expectNoDependency(&api, "src/storage/**");',
      '}',
    ].join('\n'),
    deepDiveFilename: 'test/boundaries.zig',
    docsUrl: dragonsecGithub + '/ArchUnitZig/blob/main/README.md',
    packageUrl: dragonsecGithub + '/ArchUnitZig/releases/tag/v0.0.2',
    packageLabel: 'View release',
    features: [
      'File, layer, and slice dependency policies',
      'Explicit allocator and ownership model',
      'Zig-native metrics',
      'PlantUML diagrams and graph reports',
      'Structured errors and native test helpers',
      'Versioned, immutable installation archive',
    ],
    useCases: ['Zig libraries', 'Systems tools', 'Native services', 'Compiler projects'],
    maturityNote:
      'The v0.0.2 preview targets exactly Zig 0.16.0 and documents ownership and compatibility explicitly.',
    release: '0.0.2 preview',
    runtime: 'Zig 0.16.0',
    license: 'MIT',
  },
  {
    slug: 'go',
    name: 'ArchUnitGo',
    language: 'Go',
    monogram: 'GO',
    logo: 'go',
    repo: dragonsecGithub + '/ArchUnitGo',
    description:
      'Architecture policies as plain Go test values, backed by the Go toolchain and x/tools.',
    longDescription:
      'Write the sentence your team already says aloud and let go test show where the code disagrees. ArchUnitGo covers files, layers, slices, metrics, and dependency graphs with structured violations and no special runner.',
    languageOverview:
      'Go is a compiled language built for simple tooling, fast builds, concurrency, and maintainable network services. Packages and internal directories provide useful boundaries, while architecture tests make the intended dependency direction explicit across larger modules and workspaces.',
    ecosystemHighlights: [
      'Cloud services, platform tools, CLIs, and networking',
      'Built-in testing with go test',
      'Simple package model with fast compilation',
    ],
    status: 'preview',
    statusLabel: 'Main-branch preview',
    accent: '#72d8e8',
    accentSoft: 'rgba(114, 216, 232, 0.14)',
    install: 'go get github.com/LukasNiessen/ArchUnitGo',
    installLabel: 'Go module',
    demo: {
      youtubeId: 'dFtiuRMr_MQ',
      title: 'ArchUnitGo architecture test demo',
      heading: 'Watch an architecture rule run with go test.',
      description:
        'This silent walkthrough follows an ArchUnitGo rule from fluent definition to test output. Playback starts muted, loops in place, and keeps standard controls available so you can pause at any step.',
    },
    code: [
      'package architecture_test',
      '',
      'import (',
      '    "testing"',
      '    archunit "github.com/LukasNiessen/ArchUnitGo"',
      ')',
      '',
      'func TestApiDoesNotTouchDatabase(t *testing.T) {',
      '    rule := archunit.ProjectFiles(nil).',
      '        InFolder("internal/api/**").',
      '        ShouldNot().DependOnFiles().',
      '        InFolder("internal/db/**")',
      '',
      '    archunit.AssertPasses(t, rule, nil)',
      '}',
    ].join('\n'),
    codeLanguage: 'go',
    codeFilename: 'architecture_test.go',
    deepDiveTitle: 'Use the test runner Go already provides.',
    deepDiveCopy:
      'Architecture rules are ordinary test values, so local runs and CI need no special runner. A failed policy reports structured violations through testing.T alongside the rest of the suite.',
    deepDiveCode: [
      'func TestInternalPackagesAreCycleFree(t *testing.T) {',
      '    rule := archunit.ProjectFiles(nil).',
      '        InFolder("internal/**").',
      '        Should().HaveNoCycles()',
      '',
      '    archunit.AssertPasses(t, rule, nil)',
      '}',
    ].join('\n'),
    deepDiveFilename: 'cycles_test.go',
    docsUrl: 'https://dragonsec-ai.github.io/ArchUnitGo/',
    packageUrl: 'https://pkg.go.dev/github.com/LukasNiessen/ArchUnitGo',
    packageLabel: 'View on pkg.go.dev',
    features: [
      'Go module and workspace discovery',
      'File, named-layer, and slice rules',
      'Counting and dependency metrics',
      'Structured violations with test helpers',
      'Graph snapshots and HTML reports',
      'Glob, regex, and exclusion semantics',
    ],
    useCases: ['Go services', 'Modular monoliths', 'CLI applications', 'Platform tooling'],
    maturityNote:
      'Functional on main with no tagged release yet; installation resolves to a pseudo-version and APIs may move.',
    release: 'Untagged preview',
    runtime: 'Go 1.26+',
    license: 'Repository terms',
  },
  {
    slug: 'java',
    name: 'ArchUnitJava',
    language: 'Java',
    monogram: 'JV',
    logo: 'java',
    repo: dragonsecGithub + '/ArchUnitJava',
    description:
      'Public-beta architecture testing for compiled Java code, with deterministic policies, JUnit integration, and CI-ready evidence.',
    longDescription:
      'Read class directories and JARs without loading target classes, build an immutable dependency model, and evaluate architecture policies with explicit completeness. ArchUnitJava 0.1.0 is available from Maven Central for JUnit, CLI, and lower-level Java API workflows.',
    languageOverview:
      'Java is a statically typed language that runs on the Java Virtual Machine and anchors a large ecosystem of enterprise, Android, data, and backend software. Maven and Gradle organize builds, while Spring and Jakarta EE are common application platforms. ArchUnitJava analyzes compiled bytecode as data, so target classes are never loaded or initialized during the check.',
    ecosystemHighlights: [
      'JVM portability and a mature enterprise ecosystem',
      'Spring, Jakarta EE, Maven, Gradle, and JUnit 5',
      'Compiled class and JAR analysis without application startup',
    ],
    status: 'preview',
    statusLabel: 'Public beta',
    accent: '#ff9d75',
    accentSoft: 'rgba(255, 157, 117, 0.14)',
    install: 'testImplementation("io.github.tristankruse:archunitjava:0.1.0")',
    installLabel: 'Gradle / Maven Central',
    code: [
      'Path root = Path.of("").toAbsolutePath().normalize();',
      'StringBuilder output = new StringBuilder();',
      'StringBuilder error = new StringBuilder();',
      '',
      'int exit = new CliRunner().run(new String[] {',
      '    "check",',
      '    "--config", root.resolve("archunitjava.properties").toString(),',
      '    "--root", root.toString()',
      '}, output, error);',
      '',
      'assertEquals(CliExitCode.SUCCESS.code(), exit, error.toString());',
    ].join('\n'),
    codeLanguage: 'java',
    codeFilename: 'ArchitectureTest.java',
    deepDiveTitle: 'Run architecture policy with ordinary JUnit.',
    deepDiveCopy:
      'The recommended public-beta path keeps policy in a strictly validated properties file and invokes the CLI bridge from a normal JUnit test. Compile first, then let the same test command used by the project enforce type or package dependency rules.',
    deepDiveCode: [
      '@Test',
      'void compiledApplicationRespectsItsPolicy() {',
      '    Path root = Path.of("").toAbsolutePath().normalize();',
      '    StringBuilder output = new StringBuilder();',
      '    StringBuilder error = new StringBuilder();',
      '',
      '    int exit = new CliRunner().run(new String[] {',
      '        "check", "--config", "archunitjava.properties",',
      '        "--root", root.toString(), "--result-format", "json"',
      '    }, output, error);',
      '',
      '    assertEquals(CliExitCode.SUCCESS.code(), exit, error.toString());',
      '}',
    ].join('\n'),
    deepDiveFilename: 'ArchitectureTest.java',
    docsUrl: 'https://dragonsec-ai.github.io/ArchUnitJava/',
    packageUrl: 'https://central.sonatype.com/artifact/io.github.tristankruse/archunitjava/0.1.0',
    packageLabel: 'View 0.1.0 on Maven Central',
    features: [
      'Class-directory, ordinary JAR, and multi-release JAR imports',
      'Type, package, member, module, layer, and slice policies',
      'Cycles, reachability, PlantUML, metrics, and baselines',
      'Ordinary JUnit tests and optional JUnit Platform discovery',
      'Console, JSON, SARIF, JUnit XML, and graph reports',
      'Explicit incomplete-analysis and empty-selection behavior',
    ],
    useCases: ['Spring services', 'Maven monorepos', 'Gradle builds', 'JPMS applications'],
    maturityNote:
      'Version 0.1.0 is a published public beta suitable for evaluation and new architecture-test suites. Its pre-1.0 Java API may change between minor versions, and the established third-party ArchUnit library remains the mature default for production Java systems.',
    release: '0.1.0 public beta',
    runtime: 'JDK 25; analyzes Java 8 to 25 bytecode',
    license: 'Apache-2.0 (0.1.0)',
  },
  {
    slug: 'php',
    name: 'ArchUnitPHP',
    language: 'PHP',
    monogram: 'PHP',
    repo: github + '/ArchUnitPHP',
    description: 'A planned architecture-testing library for Composer projects, PHPUnit, and Pest.',
    longDescription:
      'The PHP foundation focuses on static source analysis, honest Composer autoload resolution, lazy immutable rules, and structured violations. It is designed to integrate with PHPUnit and Pest without coupling the core to either.',
    languageOverview:
      'PHP is a dynamic language built for the web and deployed across everything from small sites to major commerce platforms. Modern PHP adds strong typing features, Composer manages packages and autoloading, and frameworks such as Laravel and Symfony give large applications a clear structure to protect.',
    ecosystemHighlights: [
      'Web applications, APIs, commerce, and content platforms',
      'Composer, Laravel, Symfony, PHPUnit, and Pest',
      'Planned static analysis without loading the application',
    ],
    status: 'planned',
    statusLabel: 'Foundation stage',
    accent: '#9aa8ff',
    accentSoft: 'rgba(154, 168, 255, 0.14)',
    install: 'Follow the public foundation backlog',
    installLabel: 'Roadmap',
    code: [
      '$rule = ArchUnit::projectFiles()',
      "    ->inFolder('src/Api/**')",
      '    ->shouldNot()',
      '    ->dependOnFiles()',
      "    ->inFolder('src/Infrastructure/**');",
      '',
      'ArchAssert::passes($rule);',
    ].join('\n'),
    codeLanguage: 'php',
    codeFilename: 'ArchitectureTest.php',
    deepDiveTitle: 'Start with Composer-aware boundaries.',
    deepDiveCopy:
      'The target API resolves namespaces through Composer before it evaluates dependency rules. This example is illustrative while the public foundation work is still underway.',
    deepDiveCode: [
      '$rule = ArchUnit::projectFiles()',
      "    ->inFolder('src/Domain/**')",
      '    ->shouldNot()',
      '    ->dependOnFiles()',
      "    ->inFolder('src/Http/**');",
      '',
      'ArchAssert::passes($rule);',
    ].join('\n'),
    deepDiveFilename: 'DomainBoundaryTest.php',
    docsUrl: github + '/ArchUnitPHP/issues',
    packageUrl: github + '/ArchUnitPHP',
    packageLabel: 'Join on GitHub',
    features: [
      'Static analysis without loading the application',
      'Composer autoloading and symbol resolution',
      'Lazy and immutable rule builders',
      'PHPUnit and Pest integration targets',
      'Structured violations',
      'Pure graph and end-to-end test boundaries',
    ],
    useCases: ['Laravel projects', 'Symfony services', 'Composer libraries', 'Legacy PHP'],
    maturityNote:
      'A public delivery skeleton and design target, not a Composer package or released API yet.',
    release: 'Planned',
    runtime: 'PHP ecosystem',
    license: 'To be finalized',
  },
];

export const projectBySlug = new Map(projects.map((project) => [project.slug, project]));

export const stableProjects = projects.filter((project) => project.status === 'stable');
