/**
 * Public evidence that leading engineering teams enforce architecture in code rather than in
 * prompts. Each entry pairs one of our short films with the claim it supports.
 *
 * Ranked by how clearly the team says it on the record, then by size. Quotes are verbatim from
 * public talks and interviews (an ellipsis marks a cut); each film's YouTube description links its
 * sources. Claims are scoped to what was said: none of these companies is said to use ArchUnit.
 */

export interface TeamEvidence {
  slug: string;
  company: string;
  /** Short label that explains the rank: what kind of evidence this is. */
  evidence: string;
  claim: string;
  summary: string;
  quote: string;
  speaker: string;
  source: string;
  youtubeId: string;
  /** Length as YouTube shows it. */
  duration: string;
}

export const teamEvidence: TeamEvidence[] = [
  {
    slug: 'openai',
    company: 'OpenAI',
    evidence: 'On camera · architecture tests',
    claim: 'At OpenAI, tests check the structure of the code itself.',
    summary:
      'Ryan Lopopolo’s team split its codebase into 750 packages by domain and layer, then added tests that check the structure itself: package privacy and the dependency edges between layers. The reason he gives: agents optimize for local coherence.',
    quote:
      '…tests that assert the structure of the code itself… package privacy, dependency edges between different layers of our stack',
    speaker: 'Ryan Lopopolo, Member of Technical Staff, OpenAI',
    source: 'AI Engineer Europe, April 2026',
    youtubeId: 'dIyQEox0xYE',
    duration: '0:54',
  },
  {
    slug: 'spacex',
    company: 'SpaceX',
    evidence: 'On camera · dependency check in CI',
    claim: 'At SpaceX, the wrong import fails CI.',
    summary:
      'On Grok Bot, the app from SpaceX AI and Cursor, the folder path tells the agent where code may run, and a dependency graph check in CI turns a wrong import into a hard failure. She calls it double protection.',
    quote:
      '…we actually check the dependency graph to make sure you’re not accidentally importing code from one directory to another.',
    speaker: 'Lauren Tan, Principal Engineer, SpaceX',
    source: 'UninformedInvestors, August 2026',
    youtubeId: '9nwLS0cElpE',
    duration: '0:59',
  },
  {
    slug: 'google',
    company: 'Google',
    evidence: 'On camera · module boundaries as a gate',
    claim: 'Google engineers: a prompt is just advice.',
    summary:
      'Why not just put the rule in the prompt? Google engineers answer that in their playbook for agents in production: deterministic gates the model can’t negotiate with. The code must compile, respect module boundaries and pass every unit test, and the agent may never edit the gates.',
    quote:
      'Prompting the model to be careful won’t actually save you here, because a prompt is just advice.',
    speaker: 'Google Cloud Tech',
    source: 'How Google engineers build AI agents in production, November 2026',
    youtubeId: '8CluHlbZ_kI',
    duration: '0:50',
  },
  {
    slug: 'shopify',
    company: 'Shopify',
    evidence: 'On camera · checks in the PR workflow',
    claim: 'Shopify’s CEO: agents love the rules engineers hate.',
    summary:
      'Tobi Lütke says engineers see strict linter rules as oppression, and agents thrive on them. Shopify’s pull request workflow rejected changes that broke the dependency graph back in 2022, and new dependency boundary checks landed in 2026.',
    quote: 'The agents love them because they give them rules.',
    speaker: 'Tobi Lütke, Founder & CEO, Shopify',
    source: 'David Senra podcast, November 2026',
    youtubeId: 'kqWwY0GNenw',
    duration: '0:52',
  },
  {
    slug: 'microsoft',
    company: 'Microsoft',
    evidence: 'In public CI · every pull request',
    claim: 'VS Code checks its layers on every pull request.',
    summary:
      'VS Code’s CI runs a layer check and a cycle check on every pull request to main, and lint rules decide which layers may import which. Its engineering manager on what happens without that gate:',
    quote: '…if you’re not gatekeeping yet, … the quality of codebase will rot very quickly.',
    speaker: 'Peng Lyu, Engineering Manager, VS Code, Microsoft',
    source: 'VS Code Live, February 2026',
    youtubeId: 'ym2GsNEvCGM',
    duration: '0:54',
  },
  {
    slug: 'stripe',
    company: 'Stripe',
    evidence: 'On camera · hard barriers',
    claim: 'Stripe relies on hard barriers, not prompts.',
    summary:
      'Coding agents now make 96% of Stripe’s pull requests. Asked what keeps the code reliable, Patrick Collison points to invariants and hard barriers. Stripe was writing tests against dependency cycles back in 2017.',
    quote:
      'It does mostly come back to this idea of relying on invariants and hard barriers, rather than things that are somewhat more subjective or discretionary or probabilistic.',
    speaker: 'Patrick Collison, Co-founder & CEO, Stripe',
    source: 'Claude Code at Stripe, September 2026',
    youtubeId: 'YAPzG4XmqLY',
    duration: '0:55',
  },
  {
    slug: 'meta',
    company: 'Meta',
    evidence: 'On camera · before agents',
    claim: 'Meta made dependency violations fail the build.',
    summary:
      'Years before agents, Instagram’s iOS build enforced dependency rules between the app and Meta’s shared code. Today Meta engineers build deterministic linters to take work away from the LLM.',
    quote: '…so if a violation was introduced, the build would instantly fail locally.',
    speaker: 'Nate Stedman, Software Engineer, Instagram (Meta)',
    source: 'Mobile @Scale, October 2023',
    youtubeId: '9Tg8b5_jmcw',
    duration: '0:58',
  },
  {
    slug: 'amazon',
    company: 'AWS',
    evidence: 'In code · the Kiro team',
    claim: 'The Kiro team at AWS gates agent PRs on structure checks.',
    summary:
      'Every pull request runs 80+ checks. A fast gate makes sure code sits in the right folders before review, PRs that fail readiness go back to the agent, and CI stops app code from importing the agent backend directly.',
    quote:
      '…we have a fast gate that really double checks things really quickly to make sure that the things are in the right folders before we move on to our reviews.',
    speaker: 'Doug Clauson, Principal Product Manager, Kiro, AWS',
    source: 'AI Engineer Code, November 2026',
    youtubeId: 'fTXI-u4beQc',
    duration: '0:47',
  },
  {
    slug: 'anthropic',
    company: 'Anthropic',
    evidence: 'Lint rules · not architecture tests',
    claim: 'At Anthropic, Claude writes the lint rules.',
    summary:
      'Anthropic keeps internal lint rules for what it enforces often, and Claude writes all of them. When its Python and Rust systems had to stay in step, a team added linting and static analysis. Lint rules rather than architecture tests, but the same instinct: write the rule down.',
    quote:
      'So for stuff that’s enforced pretty often, we actually have a bunch of internal lint rules. Claude writes 100% of these.',
    speaker: 'Boris Cherny, Creator & Head of Claude Code, Anthropic',
    source: 'Every, October 2025',
    youtubeId: 'zrHuHotrSVI',
    duration: '0:55',
  },
];
