export type ProjectStatus = 'stable' | 'preview' | 'planned';
export type ProjectLogo =
  'typescript' | 'python' | 'dotnet' | 'ruby' | 'rust' | 'zig' | 'go' | 'java' | 'php';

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
  deepDiveLanguage?: string;
  deepDiveFilename: string;
  docsUrl?: string;
  packageUrl?: string;
  packageLabel?: string;
  logo: ProjectLogo;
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
    statusLabel: 'Stable',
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
      "    .inFolder('src/infrastructure/**')",
      "    .because('Domain logic must work without infrastructure');",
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
      'Install archunit as a development dependency. Jest picks up the matcher automatically. In Vitest, enable globals so the same test can use toPassAsync().',
    release: '2.6.0',
    runtime: 'Node.js (tested on 24)',
    license: 'MIT',
  },
  {
    slug: 'python',
    name: 'ArchUnitPython',
    language: 'Python',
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
    statusLabel: 'Stable',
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
      "        .in_path('**/domain/**')",
      '        .should_not()',
      '        .depend_on_files()',
      "        .in_path('**/infrastructure/**')",
      "        .because('Keep database clients out of the domain')",
      '    )',
      '    assert_passes(rule)',
    ].join('\n'),
    codeLanguage: 'python',
    codeFilename: 'test_architecture.py',
    deepDiveTitle: 'Protect the direction between named layers.',
    deepDiveCopy:
      'For a package under src/app, pass src as the import root. This rule allows the API to call the domain and catches a domain module that imports an API handler.',
    deepDiveCode: [
      'from archunitpython import assert_passes, project_layers',
      '',
      'def test_layer_direction():',
      '    rule = (',
      "        project_layers('src')",
      "        .layer('API').defined_by('app/api/**')",
      "        .layer('Domain').defined_by('app/domain/**')",
      "        .where_layer('Domain')",
      "        .may_not_depend_on_layers('API')",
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
    release: '1.9.0',
    runtime: 'Python 3.10+',
    license: 'MIT',
  },
  {
    slug: 'dotnet',
    name: 'ArchUnit.NET',
    language: '.NET',
    logo: 'dotnet',
    repo: dragonsecGithub + '/ArchUnitNET',
    description:
      'Check C# dependencies, cycles, and metrics in your xUnit, NUnit, or MSTest suite.',
    longDescription:
      'ArchUnit.NET uses Roslyn to find the types and members your C# code uses. Write rules for files, layers, and feature slices, then run them with dotnet test. Failures identify the files that broke the rule.',
    languageOverview:
      ".NET is Microsoft's cross-platform application runtime and developer platform. C# is its most widely used language, although .NET also supports F# and Visual Basic. Teams use C# and .NET for ASP.NET web APIs, cloud services, desktop applications, games, and large enterprise systems.",
    ecosystemHighlights: [
      'C# is the primary language; .NET is the runtime and platform',
      'ASP.NET, cloud services, desktop software, and games',
      'xUnit, NUnit, and MSTest integration paths',
    ],
    status: 'stable',
    statusLabel: 'Stable',
    accent: '#c9a7ff',
    accentSoft: 'rgba(201, 167, 255, 0.14)',
    install: 'dotnet add package ArchUnit',
    installLabel: 'NuGet',
    code: [
      'using ArchUnitSharp;',
      'using ArchUnitSharp.Testing;',
      'using Xunit;',
      '',
      'public class ArchitectureTests',
      '{',
      '    [Fact]',
      '    public void DomainStaysIndependent() =>',
      '        Project.ProjectFiles()',
      '            .InFolder("src/Domain/**")',
      '            .ShouldNot().DependOn()',
      '            .InFolder("src/Infrastructure/**")',
      '            .AssertPasses();',
      '}',
    ].join('\n'),
    codeLanguage: 'csharp',
    codeFilename: 'ArchitectureTests.cs',
    deepDiveTitle: 'Find cycles across C# projects.',
    deepDiveCopy:
      'Run this test in a solution with your application code under src. The rule checks the selected files for dependency loops, including references written with fully qualified type names.',
    deepDiveCode: [
      'using ArchUnitSharp;',
      'using ArchUnitSharp.Testing;',
      'using Xunit;',
      '',
      'public class CycleTests',
      '{',
      '    [Fact]',
      '    public void SourceHasNoCycles() =>',
      '        Project.ProjectFiles()',
      '            .InPath("src/**")',
      '            .Should().HaveNoCycles()',
      '            .AssertPasses();',
      '}',
    ].join('\n'),
    deepDiveFilename: 'CycleTests.cs',
    docsUrl: 'https://dragonsec-ai.github.io/ArchUnitNET/',
    packageUrl: 'https://www.nuget.org/packages/ArchUnit/',
    packageLabel: 'View on NuGet',
    features: [
      'Cycles, boundaries, naming, and placement rules',
      'Shared assertions for xUnit, NUnit, and MSTest',
      'Layer policies and PlantUML checks for feature slices',
      'Dependency graphs in Mermaid, DOT, D2, CSV, JSON, and HTML',
      'Structured violations for custom assertions',
      'File size, cohesion, and coupling thresholds',
    ],
    useCases: [
      'ASP.NET services',
      'Modular monoliths',
      'Clean architecture',
      'Legacy modernization',
    ],
    maturityNote:
      'Install ArchUnit from NuGet in a .NET 10 test project. The C# code you analyze can target earlier frameworks. Version 3 uses the ArchUnitSharp namespaces.',
    release: '3.1.0',
    runtime: '.NET 10 test project',
    license: 'MIT',
  },
  {
    slug: 'ruby',
    name: 'ArchUnitRuby',
    language: 'Ruby',
    logo: 'ruby',
    repo: dragonsecGithub + '/ArchUnitRuby',
    description:
      'Executable architecture rules for Ruby and Rails, with RSpec and Minitest-friendly assertions.',
    longDescription:
      'Check dependencies, cycles, and naming conventions in RSpec, Minitest, or plain Ruby. ArchUnitRuby uses Prism to read source files without booting Rails. You can also check method signatures and trace explicit Rails associations.',
    languageOverview:
      'Ruby is a dynamic, object-oriented language designed around expressive code and developer happiness. It is best known for Ruby on Rails, but it also powers command-line tools, background workers, APIs, and long-lived business systems. Architecture tests make implicit Rails conventions visible and enforceable.',
    ecosystemHighlights: [
      'Dynamic, object-oriented, and optimized for readable code',
      'Ruby on Rails, Sidekiq, RSpec, and Minitest',
      'Useful for modular monoliths and growing Rails codebases',
    ],
    status: 'stable',
    statusLabel: 'Stable',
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
      "      .because('Route database access through the service layer')",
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
      'Named calls, method signatures, and class selectors',
      'Metrics and dependency graph reports',
      'PlantUML adherence and exports',
      'CLI baselines and opt-in Rails association checks',
    ],
    useCases: ['Rails applications', 'Ruby services', 'Gems', 'Modular monoliths'],
    maturityNote:
      'Add the archunit gem to your test bundle. RSpec and Minitest are optional, and the CLI can compare new findings against a saved baseline.',
    release: '1.2.0',
    runtime: 'Ruby 3.3+',
    license: 'MIT',
  },
  {
    slug: 'rust',
    name: 'ArchUnitRust',
    language: 'Rust',
    logo: 'rust',
    repo: dragonsecGithub + '/ArchUnitRust',
    description:
      'Cargo-native architecture tests with immutable builders and structured, source-backed violations.',
    longDescription:
      'Run architecture rules with cargo test. ArchUnitRust discovers the Cargo workspace, checks production targets, and points to the exact reference behind a broken rule. Add a reason with because() so people and coding agents can see why the boundary matters.',
    languageOverview:
      'Rust is a compiled systems language focused on memory safety, predictable performance, and fearless concurrency without a garbage collector. Cargo provides a strong package and workspace model, while architecture rules help larger Rust systems keep crate and module boundaries intentional.',
    ecosystemHighlights: [
      'Memory safety and native performance',
      'Cargo packages, workspaces, libraries, and services',
      'Strong fit for systems, infrastructure, and CLI software',
    ],
    status: 'stable',
    statusLabel: 'Stable',
    accent: '#ffc29a',
    accentSoft: 'rgba(255, 194, 154, 0.14)',
    install: 'cargo add --dev archunit@1.0.0',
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
      '        .in_path("src/database/**")',
      '        .because("handlers must go through the application layer");',
      '',
      '    assert_passes!(rule);',
      '}',
    ].join('\n'),
    codeLanguage: 'rust',
    codeFilename: 'tests/architecture.rs',
    deepDiveTitle: 'Find the shortest cycles in a Cargo workspace.',
    deepDiveCopy:
      'Run cargo test --workspace to check the production graph. Each file involved in a cycle appears in a shortest loop through that file, with the source reference behind each step. Shared loops appear only once.',
    deepDiveCode: [
      'use archunit::{assert_passes, project_files};',
      '',
      '#[test]',
      'fn production_targets_are_cycle_free() {',
      '    let rule = project_files().should().have_no_cycles();',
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
      'Rule explanations and file, line, and column references',
    ],
    useCases: ['Cargo workspaces', 'CLI tools', 'Rust services', 'Systems projects'],
    maturityNote:
      'The 1.x compatibility contract covers the public Rust API, analysis defaults, and report formats. When upgrading, check for newly detected references in macros and attributes.',
    release: '1.0.0',
    runtime: 'Rust 1.85+',
    license: 'MIT',
  },
  {
    slug: 'zig',
    name: 'ArchUnitZig',
    language: 'Zig',
    logo: 'zig',
    repo: dragonsecGithub + '/ArchUnitZig',
    description:
      'Check imports, cycles, and file boundaries in native Zig tests with explicit allocator ownership.',
    longDescription:
      'ArchUnitZig reads literal imports, embedded files, and C headers without executing build.zig during analysis. Add the archunit module to your test target, then run file, layer, slice, and metric rules with zig build test.',
    languageOverview:
      'Zig is a compiled systems language with explicit memory management, straightforward cross-compilation, and close interoperability with C. Its build system and allocator model keep resource ownership visible, so ArchUnitZig follows the same principle in both analysis and rule lifecycles.',
    ecosystemHighlights: [
      'Explicit allocators and predictable native binaries',
      'Cross-compilation, systems tooling, and C interoperability',
      'Architecture checks compiled as native Zig tests',
    ],
    status: 'stable',
    statusLabel: 'Stable',
    accent: '#ffcf73',
    accentSoft: 'rgba(255, 207, 115, 0.14)',
    install:
      'zig fetch --save-exact=archunit https://github.com/dragonsec-ai/ArchUnitZig/archive/refs/tags/v1.0.0.tar.gz',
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
      '    var scope = try files.inPath(&.{',
      '        .{ .glob = "src/*.zig" },',
      '        .{ .glob = "src/**/*.zig" },',
      '    });',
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
      'This test catches direct imports from the API into storage. Import boundaries.zig from a test block in test/architecture.zig so zig build test runs both checks. Each defer releases a builder or rule when the block ends.',
    deepDiveCode: [
      'const std = @import("std");',
      'const archunit = @import("archunit");',
      '',
      'test "api does not import storage" {',
      '    var files = try archunit.files(std.testing.allocator, .{});',
      '    defer files.deinit();',
      '',
      '    var api = try files.inPath(&.{.{ .glob = "src/api/**" }});',
      '    defer api.deinit();',
      '    var forbidden = try api.shouldNot();',
      '    defer forbidden.deinit();',
      '    var dependency = try forbidden.dependOnFiles();',
      '    defer dependency.deinit();',
      '    var rule = try dependency.inPath(&.{.{ .glob = "src/storage/**" }});',
      '    defer rule.deinit(std.testing.allocator);',
      '    try archunit.expectPasses(&rule, .init(.init(std.testing.allocator, std.testing.io)));',
      '}',
    ].join('\n'),
    deepDiveFilename: 'test/boundaries.zig',
    docsUrl: 'https://dragonsec-ai.github.io/ArchUnitZig/',
    packageUrl: dragonsecGithub + '/ArchUnitZig/releases/tag/v1.0.0',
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
      'The stable release targets Zig 0.16.0 exactly. Pin the archive and package hash in build.zig.zon, then expose the archunit module to the test target in build.zig.',
    release: '1.0.0',
    runtime: 'Zig 0.16.0',
    license: 'MIT',
  },
  {
    slug: 'go',
    name: 'ArchUnitGo',
    language: 'Go',
    logo: 'go',
    repo: dragonsecGithub + '/ArchUnitGo',
    description:
      'Architecture policies as plain Go test values, backed by the Go toolchain and x/tools.',
    longDescription:
      'Run architecture checks alongside ordinary Go tests. ArchUnitGo checks files, layers, slices, and metrics. When an import breaks a rule, go test shows the declaration, its location, and the reason you supplied with Because().',
    languageOverview:
      'Go is a compiled language built for simple tooling, fast builds, concurrency, and maintainable network services. Packages and internal directories provide useful boundaries, while architecture tests make the intended dependency direction explicit across larger modules and workspaces.',
    ecosystemHighlights: [
      'Cloud services, platform tools, CLIs, and networking',
      'Built-in testing with go test',
      'Simple package model with fast compilation',
    ],
    status: 'stable',
    statusLabel: 'Stable',
    accent: '#72d8e8',
    accentSoft: 'rgba(114, 216, 232, 0.14)',
    install: 'go get github.com/LukasNiessen/ArchUnitGo@v1.0.0',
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
      '        InFolder("internal/db/**").',
      '        Because("the service layer checks permissions before database access")',
      '',
      '    archunit.AssertPasses(t, rule, nil)',
      '}',
    ].join('\n'),
    codeLanguage: 'go',
    codeFilename: 'architecture_test.go',
    deepDiveTitle: 'Use the test runner Go already provides.',
    deepDiveCopy:
      'Run go test ./... locally or in CI. The rule checks imports between packages under internal/ and reports each cycle through testing.T alongside the rest of the suite.',
    deepDiveCode: [
      'package architecture_test',
      '',
      'import (',
      '    "testing"',
      '    archunit "github.com/LukasNiessen/ArchUnitGo"',
      ')',
      '',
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
      'Go module discovery and build tag support',
      'File, named-layer, and slice rules',
      'Counting and dependency metrics',
      'Structured violations with test helpers',
      'Graph snapshots and HTML reports',
      'Glob, regex, and exclusion semantics',
    ],
    useCases: ['Go services', 'Modular monoliths', 'CLI applications', 'Platform tooling'],
    maturityNote:
      'The v1 series preserves public API compatibility. The Go module and import path remain github.com/LukasNiessen/ArchUnitGo even though the repository now lives under dragonsec-ai.',
    release: '1.0.0',
    runtime: 'Go 1.26+',
    license: 'MIT',
  },
  {
    slug: 'java',
    name: 'ArchUnitJava',
    language: 'Java',
    logo: 'java',
    repo: dragonsecGithub + '/ArchUnitJava',
    description:
      'Check Java dependencies and package cycles against compiled classes and JARs in JUnit or CI.',
    longDescription:
      'ArchUnitJava reads compiled classes and JARs without starting your application. Define a boundary in archunitjava.properties and run it from JUnit. The example checks the compiled output of a Gradle Java project.',
    languageOverview:
      'Java is a statically typed language that runs on the Java Virtual Machine and anchors a large ecosystem of enterprise, Android, data, and backend software. Maven and Gradle organize builds, while Spring and Jakarta EE are common application platforms. ArchUnitJava analyzes compiled bytecode as data, so target classes are never loaded or initialized during the check.',
    ecosystemHighlights: [
      'JVM portability and a mature enterprise ecosystem',
      'Spring, Jakarta EE, Maven, Gradle, and JUnit Jupiter',
      'Compiled class and JAR analysis without application startup',
    ],
    status: 'stable',
    statusLabel: 'Stable',
    accent: '#ff9d75',
    accentSoft: 'rgba(255, 157, 117, 0.14)',
    install: 'testImplementation("io.github.tristankruse:archunitjava:1.0.0")',
    installLabel: 'Gradle / Maven Central',
    code: [
      'schema=archunitjava.cli.v1',
      'inputs=build/classes/java/main',
      'rules=domain',
      '',
      'rule.domain.domain=types',
      'rule.domain.mode=no',
      'rule.domain.origins=glob:com.example.domain.**',
      'rule.domain.targets=glob:com.example.infrastructure.**',
      'rule.domain.external=ignore',
    ].join('\n'),
    codeLanguage: 'properties',
    codeFilename: 'archunitjava.properties',
    deepDiveTitle: 'Run the boundary check in JUnit.',
    deepDiveCopy:
      'Save the policy at the project root and replace com.example with your package name. Add this test to your JUnit Jupiter suite and run ./gradlew test. For Maven, change inputs to target/classes and run mvn test.',
    deepDiveLanguage: 'java',
    deepDiveCode: [
      'import dev.archunitjava.cli.CliExitCode;',
      'import dev.archunitjava.cli.CliRunner;',
      'import org.junit.jupiter.api.Test;',
      'import static org.junit.jupiter.api.Assertions.assertEquals;',
      '',
      'class ArchitectureTest {',
      '    @Test void domainStaysIndependent() {',
      '        var report = new StringBuilder();',
      '        int exit = new CliRunner().run(new String[] {',
      '            "check", "--config", "archunitjava.properties",',
      '            "--root", "."',
      '        }, report, report);',
      '        assertEquals(CliExitCode.SUCCESS.code(), exit, report.toString());',
      '    }',
      '}',
    ].join('\n'),
    deepDiveFilename: 'ArchitectureTest.java',
    docsUrl: 'https://dragonsec-ai.github.io/ArchUnitJava/',
    packageUrl: 'https://central.sonatype.com/artifact/io.github.tristankruse/archunitjava/1.0.0',
    packageLabel: 'View on Maven Central',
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
      'The stable v1 release runs on JDK 25 and analyzes javac output from Java 8 through 25. ArchUnitJava has its own API and Maven coordinates, distinct from TNG’s ArchUnit.',
    release: '1.0.0',
    runtime: 'JDK 25',
    license: 'MIT',
  },
  {
    slug: 'php',
    name: 'ArchUnitPHP',
    language: 'PHP',
    logo: 'php',
    repo: dragonsecGithub + '/ArchUnitPHP',
    description: 'Architecture tests for Composer projects with PHPUnit, Pest, or plain PHP.',
    longDescription:
      'Check which files, types, and namespaces may depend on one another. ArchUnitPHP reads PHP source and Composer metadata without booting your application, so you can test boundaries, find cycles, and enforce metric limits in CI.',
    languageOverview:
      'PHP is a dynamic language built for the web and deployed across everything from small sites to major commerce platforms. Modern PHP adds strong typing features, Composer manages packages and autoloading, and frameworks such as Laravel and Symfony give large applications a clear structure to protect.',
    ecosystemHighlights: [
      'Web applications, APIs, commerce, and content platforms',
      'Composer, Laravel, Symfony, PHPUnit, and Pest',
      'Static analysis of PHP source and Composer autoload rules',
    ],
    status: 'stable',
    statusLabel: 'Stable',
    accent: '#9aa8ff',
    accentSoft: 'rgba(154, 168, 255, 0.14)',
    install: 'composer require --dev archunit/archunit',
    installLabel: 'Composer',
    code: [
      '<?php',
      'use ArchUnitPHP\\ArchUnit;',
      'use ArchUnitPHP\\Testing\\PHPUnit\\ArchitectureConstraint;',
      'use PHPUnit\\Framework\\TestCase;',
      '',
      'final class ArchitectureTest extends TestCase',
      '{',
      '    public function testDomainIsIndependent(): void',
      '    {',
      '        $rule = ArchUnit::files()',
      "            ->inFolder('src/Domain/**')",
      '            ->shouldNot()->dependOnFiles()',
      "            ->inFolder('src/Infrastructure/**');",
      '        self::assertThat($rule, new ArchitectureConstraint());',
      '    }',
      '}',
    ].join('\n'),
    codeLanguage: 'php',
    codeFilename: 'ArchitectureTest.php',
    deepDiveTitle: 'Check for cycles with plain PHP.',
    deepDiveCopy:
      'Save this script beside composer.json and run php cycles.php. ArchAssert reports dependency loops under src and exits with an error when the rule fails. You can run it as a separate CI step.',
    deepDiveCode: [
      '<?php',
      'use ArchUnitPHP\\ArchUnit;',
      'use ArchUnitPHP\\Testing\\ArchAssert;',
      '',
      "require __DIR__ . '/vendor/autoload.php';",
      '',
      '$rule = ArchUnit::files(__DIR__)',
      "    ->inFolder('src/**')",
      '    ->should()->haveNoCycles();',
      '',
      'ArchAssert::passes($rule);',
    ].join('\n'),
    deepDiveFilename: 'cycles.php',
    docsUrl: 'https://dragonsec-ai.github.io/ArchUnitPHP/',
    packageUrl: 'https://packagist.org/packages/archunit/archunit',
    packageLabel: 'View on Packagist',
    features: [
      'Static analysis without loading the application',
      'Composer autoloading and symbol resolution',
      'File, type, and namespace cycle checks',
      'PHPUnit and Pest assertions',
      'Layer rules and PlantUML checks for slices',
      'Dependency graphs and HTML metric reports',
    ],
    useCases: ['Laravel projects', 'Symfony services', 'Composer libraries', 'Legacy PHP'],
    maturityNote:
      'Available on Packagist as archunit/archunit. The package works with plain PHP and includes an optional assertion constraint for PHPUnit 12 and Pest 4.',
    release: '1.0.0',
    runtime: 'PHP 8.3 to 8.6',
    license: 'MIT',
  },
];

export const projectBySlug = new Map(projects.map((project) => [project.slug, project]));

export const stableProjects = projects.filter((project) => project.status === 'stable');
