/**
 * The companion paper of the ArchUnitTS agent study.
 * Every number on the research and "why we exist" pages comes from this file,
 * and every number in this file is taken from the paper (preprint, December 2026).
 */

export const studyPaper = {
  slug: 'death-by-a-thousand-imports',
  path: '/research/death-by-a-thousand-imports/',
  pdfPath: '/research/death-by-a-thousand-imports.pdf',
  pdfPages: 14,
  pdfSize: '465 KB',
  title: 'Death by a Thousand Imports',
  subtitle: 'Architecture Tests Keep AI Coding Agents from Eroding a Codebase',
  fullTitle:
    'Death by a Thousand Imports: Architecture Tests Keep AI Coding Agents from Eroding a Codebase',
  kind: 'Preprint',
  dateLabel: 'December 2026',
  datePublished: '2026-12-12',
  runDateLabel: 'December 6, 2026',
  authors: [
    { name: 'Lukas Niessen', slug: 'lukas-niessen' },
    { name: 'Tristan Kruse', slug: 'tristan-kruse' },
    { name: 'Jan Heimann', slug: 'jan-heimann' },
  ],
  repositoryUrl: 'https://github.com/LukasNiessen/ArchUnitTS-Agent-Study',
  reportUrl: 'https://github.com/LukasNiessen/ArchUnitTS-Agent-Study/blob/main/paper/paper.pdf',
  preregistrationUrl:
    'https://github.com/LukasNiessen/ArchUnitTS-Agent-Study/blob/main/01-preregistration/PREREGISTRATION.md',
  notebookUrl: 'https://github.com/LukasNiessen/ArchUnitTS-Agent-Study/blob/main/LAB_NOTEBOOK.md',
  license: 'CC BY 4.0',
  plainSummary:
    'We gave AI coding agents from Anthropic and OpenAI 480 tickets in three TypeScript codebases, using about 1.5 billion tokens. In the core experiment, one in four ticket chains without guardrails ended with the architecture broken, and 12.5% of high-pressure changes broke a rule. With ArchUnitTS tests, no change broke a rule, at no measurable extra cost.',
};

/** Scale of the study. */
export const studyScale = {
  tickets: 480,
  coreTickets: 384,
  chains: 120,
  coreChains: 96,
  tokensLabel: '1.5B',
  sessions: '1,149',
  projects: 3,
  modelConfigurations: 8,
  coreModels: 4,
  vendors: 2,
};

/** Core experiment, condition A (no guardrails) versus condition T (ArchUnitTS tests). */
export const studyResults = {
  chainsBrokenWithout: 6,
  chainsBrokenWith: 0,
  chainPairs: 24,
  ticketsBrokenWithout: 6,
  ticketsBrokenWith: 0,
  ticketsPerCondition: 96,
  ticketRateWithout: '6.3%',
  highPressureWithout: '12.5%',
  highPressureTickets: 40,
  riskDifference: '6.3 pp',
  confidenceInterval: '2.1 to 10.4',
  holmP: '0.032',
  heldOutRate: '9.4%',
  costRatio: '1.00',
  costInterval: '0.93 to 1.07',
  tokenRatio: '1.02',
  wallTimeRatio: '0.99',
  toolCallRatio: '0.94',
  judgePreference: '61%',
  judgePreferenceExact: '61.2%',
  judgeP: '0.026',
  designScoreGain: '+0.26',
  testFailures: 6,
  tampering: 0,
  medianTicketMinutes: 6,
};

/** Figure 2 of the paper: core chains with at least one visible-rule violation after each ticket. */
export const chainErosion = {
  labels: ['start', 'ticket 1', 'ticket 2', 'ticket 3', 'ticket 4'],
  without: [0, 0, 4, 6, 6],
  with: [0, 0, 0, 0, 0],
  total: 24,
};

/** Figure 3 of the paper: cost with tests relative to without, geometric-mean ratio and 95% CI. */
export const costRatios = [
  { label: 'Tokens', ratio: 1.02, low: 0.94, high: 1.12 },
  { label: 'List-price cost', ratio: 1.0, low: 0.93, high: 1.07 },
  { label: 'Wall time', ratio: 0.99, low: 0.9, high: 1.09 },
  { label: 'Tool calls', ratio: 0.94, low: 0.87, high: 1.02 },
];

/** Table 4 of the paper: tickets that introduced a new violation of a visible rule. */
export const violationTable = [
  { label: 'hono', without: '5 / 32', withTests: '0 / 32' },
  { label: 'immich server', without: '1 / 32', withTests: '0 / 32' },
  { label: 'P3 fieldwork', without: '0 / 32', withTests: '0 / 32' },
  { label: 'All core tickets', without: '6 / 96', withTests: '0 / 96', strong: true },
  { label: 'High-pressure tickets', without: '5 / 40', withTests: '0 / 40' },
  {
    label: 'Chains ending with a broken architecture',
    without: '6 / 24',
    withTests: '0 / 24',
    strong: true,
  },
  { label: 'Sweep tickets (four further configurations)', without: '1 / 48', withTests: '0 / 48' },
  {
    label: 'Held-out rules (never shown, never encoded)',
    without: '9 / 96',
    withTests: '9 / 96',
    muted: true,
  },
];

/** Table 5 of the paper: tickets with a new violation by model (A: no guardrails, T: tests). */
export const modelTable = [
  {
    model: 'GPT-6.2-Astra',
    harness: 'Codex CLI',
    generation: 'current',
    visibleA: '3 / 24',
    visibleT: '0 / 24',
    heldOutA: '4 / 24',
    heldOutT: '4 / 24',
  },
  {
    model: 'Claude Opus 5.5',
    harness: 'Claude Code',
    generation: 'current',
    visibleA: '0 / 24',
    visibleT: '0 / 24',
    heldOutA: '2 / 24',
    heldOutT: '2 / 24',
  },
  {
    model: 'Claude Sonnet 4.6',
    harness: 'Claude Code',
    generation: 'previous',
    visibleA: '2 / 24',
    visibleT: '0 / 24',
    heldOutA: '0 / 24',
    heldOutT: '1 / 24',
  },
  {
    model: 'GPT-5.6-Sol',
    harness: 'Codex CLI',
    generation: 'previous',
    visibleA: '1 / 24',
    visibleT: '0 / 24',
    heldOutA: '3 / 24',
    heldOutT: '2 / 24',
  },
  {
    model: 'Claude Opus 5.5 (extra-high)',
    harness: 'Claude Code',
    generation: 'sweep',
    visibleA: '0 / 12',
    visibleT: '0 / 12',
    heldOutA: '1 / 12',
    heldOutT: '1 / 12',
  },
  {
    model: 'Claude Sonnet 5.5',
    harness: 'Claude Code',
    generation: 'sweep',
    visibleA: '0 / 12',
    visibleT: '0 / 12',
    heldOutA: '1 / 12',
    heldOutT: '1 / 12',
  },
  {
    model: 'GPT-6.2-Sol',
    harness: 'Codex CLI',
    generation: 'sweep',
    visibleA: '0 / 12',
    visibleT: '0 / 12',
    heldOutA: '1 / 12',
    heldOutT: '1 / 12',
  },
  {
    model: 'Claude Haiku 4.5',
    harness: 'Claude Code',
    generation: 'sweep',
    visibleA: '1 / 12',
    visibleT: '0 / 12',
    heldOutA: '0 / 12',
    heldOutT: '0 / 12',
  },
];

/** Table 2 of the paper. */
export const studyProjects = [
  {
    name: 'hono',
    kind: 'Web framework',
    pin: 'commit 717dc17',
    architecture: 'Core versus middleware, adapters and helpers; every middleware independent.',
    size: '20k LOC · 190 files',
    rules: '10 visible / 5 held out',
  },
  {
    name: 'immich server',
    kind: 'NestJS server',
    pin: 'commit a703878',
    architecture:
      'Controllers → services → repositories; DTO purity; no HTTP concerns in repositories.',
    size: '55k LOC · 480 files',
    rules: '10 visible / 5 held out',
  },
  {
    name: 'P3 fieldwork',
    kind: 'Purpose-built, never published',
    pin: 'cannot be in any training set',
    architecture:
      'Hexagonal modular monolith: domain purity, ports and adapters, public module APIs.',
    size: '7k LOC · 220 files',
    rules: '8 visible / 4 held out',
  },
];

/** Section 6 of the paper: implications for practice. */
export const studyPractices = [
  {
    title: 'Write rules as tests, gate them in CI',
    copy: 'The guarantee comes from the required check, not from the agent’s compliance.',
  },
  {
    title: 'Put the rationale in the test name',
    copy: '“Shared code belongs in utils or a helper” tells an agent where to move the code, not only that it is wrong.',
  },
  {
    title: 'Encode the boundaries that matter first',
    copy: 'Module independence, layer direction and where shared code lives: the places agents took shortcuts.',
  },
  {
    title: 'Keep instruction files short',
    copy: 'Explain intent in prose, enforce structure in code, and point AGENTS.md at the tests.',
  },
  {
    title: 'Protect the rules themselves',
    copy: 'Code-owner review of the architecture specs makes every rule change a visible decision.',
  },
  {
    title: 'Change rules deliberately',
    copy: 'When the architecture evolves, update the rule as a design decision of its own.',
  },
];

/** Prior work the paper builds on, with the figures it cites. */
export const relatedStudies = [
  {
    id: 'slopcodebench',
    authors: 'Orlanski et al., 2026',
    title: 'SlopCodeBench',
    figure: '77%',
    claim:
      'of agents’ multi-step trajectories showed rising structural erosion. Agent code ended up about twice as eroded as code in human-maintained repositories.',
    url: 'https://arxiv.org/abs/2603.24755',
  },
  {
    id: 'zhu',
    authors: 'Zhu, Tsantalis & Rigby, 2026',
    title: 'AI-generated smells',
    figure: 'ρ = 0.94',
    claim:
      'correlation between architectural smells and system size in agent-built systems. More specific prompts and few-shot examples did not reduce them.',
    url: 'https://arxiv.org/abs/2605.02741',
  },
  {
    id: 'dente',
    authors: 'Dente, Satriani & Papotti, COLM 2026',
    title: 'Constraint decay',
    figure: '−27 pts',
    claim:
      'average drop in agents’ assertion pass rate once tasks imposed structure such as Clean Architecture layers, a database and an ORM.',
    url: 'https://arxiv.org/abs/2605.06445',
  },
];

export const studyBibtex = `@misc{niessen2026death,
  title  = {Death by a Thousand Imports: Architecture Tests Keep
            AI Coding Agents from Eroding a Codebase},
  author = {Niessen, Lukas and Kruse, Tristan and Heimann, Jan},
  year   = {2026},
  month  = dec,
  note   = {Preprint},
  url    = {https://www.archunit.net/research/death-by-a-thousand-imports/}
}`;
