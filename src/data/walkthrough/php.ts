import type { LibraryWalkthrough } from '../howItWorks';
import { projectBySlug } from '../projects';

const project = projectBySlug.get('php')!;

export const php = {
  language: {
    id: 'php',
    label: 'PHP',
    shortLabel: 'PHP',
    libraryName: project.name,
    shikiLang: 'php',
    accent: project.accent,
    projectSlug: project.slug,
    typingModel: 'Dynamic',
    discoveryAnchor: 'composer.json and autoload roots',
    parserEngine: 'PHP-Parser 5 and NameResolver',
    testRunner: 'PHPUnit, Pest or ArchAssert',
  },
  ingestion: {
    headline: 'Start with the PHP files Composer knows about.',
    plainSummary:
      'ArchUnitPHP reads the autoload configuration and parses source without starting the application. This keeps database connections and framework boot code out of the analysis.',
    steps: [
      {
        number: '01',
        title: 'Find the project',
        plain: 'Use the nearest composer.json or pass an explicit project path.',
        technical:
          'PSR-4, PSR-0, classmap and files entries define the default source set. AnalysisOptions can narrow it.',
      },
      {
        number: '02',
        title: 'Parse each file',
        plain: 'Read the PHP syntax and keep the location of each reference.',
        technical:
          'PHP-Parser produces syntax nodes. A parse error identifies the affected file and the line when available.',
      },
      {
        number: '03',
        title: 'Collect names and references',
        plain:
          'Match imported names and aliases to their namespace before looking for a declaration.',
        technical:
          'NameResolver preserves the original nodes while visitors collect declarations, references and cohesion data.',
      },
    ],
    filename: 'src/Common/Extraction/AstExtractor.php',
    codeCaption: 'Parsing a file in AstExtractor::extract, abridged',
    code: [
      '$file = (new ProjectRelativePath($path))->value;',
      '$collector = new AstFactsCollector($file);',
      '$cohesion = new CohesionFactsCollector();',
      '$traverser = new NodeTraverser(',
      "    new NameResolver(options: ['replaceNodes' => false]),",
      '    $collector, $cohesion',
      ');',
      '$nodes = $this->parser->parse($source);',
      'if ($nodes === null) {',
      "    throw new SourceError('Cannot parse PHP source.', $file);",
      '}',
      '$traverser->traverse($nodes);',
    ].join('\n'),
    limitationTitle: 'Names constructed at runtime',
    limitationCopy:
      'A generated class name or a dynamic include may have no provable target. Strict dependency checks raise IncompleteAnalysis if unresolved evidence affects the selected code.',
  },
  resolution: {
    headline: 'Trace a class name to the file that declares it.',
    plainSummary:
      'A use declaration and a constructor parameter can point to the same class. The file rule can report one forbidden dependency and show both lines as evidence.',
    story: [
      {
        stage: 'Source',
        token: 'src/Domain/Service.php',
        summary: 'A domain service takes a repository as a constructor argument.',
      },
      {
        stage: 'Name',
        token: 'Repository',
        summary: 'The import binds the short name to App\\Infrastructure\\Repository.',
      },
      {
        stage: 'Declaration',
        token: 'src/Infrastructure/Repository.php',
        summary: 'The symbol index finds the class declaration in the project.',
      },
      {
        stage: 'Dependency',
        token: 'Service.php → Repository.php',
        summary: 'The edge points from the file using the class to the file declaring it.',
      },
    ],
    edgeShapeNote:
      'ArchUnitPHP distinguishes internal files, Composer packages, platform symbols, resources and unresolved targets.',
    filename: 'src/Common/Extraction/TargetClassifier.php',
    codeCaption: 'Classifying an exact internal match after checking for ambiguous names',
    code: [
      '$declaration = $resolution->target();',
      'if (',
      '    $declaration !== null',
      '    && $reference->kind->key($reference->name)',
      '        === $reference->kind->key($declaration->name)',
      ') {',
      '    return new DependencyTarget(',
      '        TargetKind::InternalFile,',
      '        $declaration->location->path,',
      '        $declaration->name',
      '    );',
      '}',
    ].join('\n'),
  },
  rules: {
    boundaryTitle: 'Keep infrastructure out of the domain with PHPUnit',
    boundaryFilename: project.codeFilename,
    boundaryCode: project.code,
    cycleTitle: 'Check the files under src for cycles',
    cycleFilename: project.deepDiveFilename,
    cycleCode: project.deepDiveCode,
    evaluationCaption: 'Checking direct dependencies of selected files',
    evaluationFilename: 'src/Files/Assertion/FileAssertions.php',
    evaluationCode: [
      '$subjects = array_fill_keys($files, true);',
      '$violations = [];',
      'foreach ($graph->edges as $dependency) {',
      '    if (isset($subjects[$dependency->sourceLabel])',
      '        && !$mood->accepts($objects->matches(',
      '            static fn (): string => $dependency->targetLabel',
      '        ))) {',
      '        $violations[] = new FileDependencyViolation($rule, $dependency, $mood);',
      '    }',
      '}',
      'return $violations;',
    ].join('\n'),
    emptyGuardNote:
      'Selecting no subject files produces a violation unless you pass new CheckOptions(allowEmptyTests: true).',
  },
  cycle: {
    headline: 'Enumerate cycles in the selected graph.',
    note: 'ArchUnitPHP uses Tarjan and Johnson on the projected graph. The default limit is 1,000 cycles. A truncated result keeps the cycles already found and their underlying edges.',
    filename: 'src/Common/Projection/GraphCycles.php',
    code: [
      'public static function enumerate(ProjectedGraph $graph, ?CycleOptions $options = null): CycleResult',
      '{',
      '    $options ??= new CycleOptions();',
      '',
      '    return JohnsonCycles::enumerate(',
      '        DirectedGraph::fromProjection($graph, $options->includeSelfLoops),',
      '        $options->maxCycles,',
      '    );',
      '}',
    ].join('\n'),
  },
  test: {
    runnerSummary: 'Run the same rule with ArchAssert in a plain PHP script, PHPUnit or Pest.',
    filename: 'src/Testing/ArchAssert.php',
    code: [
      'public static function passes(Checkable $rule, ?CheckOptions $options = null): void',
      '{',
      '    $violations = $rule->check($options);',
      '    if ($violations !== []) {',
      '        throw new ArchitectureAssertionFailed(ViolationFormatter::format($violations), $violations);',
      '    }',
      '}',
    ].join('\n'),
    sampleFailure: [
      '1 architecture violation.',
      'files.depend-on-files',
      '  1. src/Domain/Service.php:5 has a forbidden dependency on src/Infrastructure/Repository.php (class-import at line 5, type-reference at line 9).',
    ].join('\n'),
  },
} satisfies LibraryWalkthrough;
