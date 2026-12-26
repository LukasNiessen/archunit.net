/**
 * Organizations whose public repositories use an ArchUnit library, shown on Who uses ArchUnit.
 *
 * The list comes from a review of public GitHub code compiled in December 2026 and is ordered by
 * the organization's size and standing, then by how deeply its repository uses the library. Only
 * repositories owned by the organization count. Personal projects are left out, and so is any
 * developer's employer, because a personal repository says nothing about the employer. The page
 * names each organization in text only, never with its logo, and makes no claim of endorsement.
 */

export type AdopterLibrary = 'ArchUnitTS' | 'ArchUnitPython' | 'ArchUnitRust';

export interface Adopter {
  name: string;
  /** One neutral line on who the organization is. */
  about: string;
  country: string;
  libraries: AdopterLibrary[];
  /** The public repository that shows the use, as owner/name. */
  repo: string;
  /** How many further repositories of the same organization use a library. */
  moreRepos?: number;
}

export const adoptersSnapshot = {
  compiled: 'December 2026',
  reviewedOn: '2026-12-26',
  reviewedOnLabel: 'December 26, 2026',
};

export interface AdoptionMonth {
  /** Calendar month as YYYY-MM. */
  month: string;
  /** Repositories whose first ArchUnit architecture test landed in this month. */
  added: number;
  /** Running total of repositories with a dated first architecture test. */
  total: number;
}

/**
 * Public GitHub repositories that still use an ArchUnit library, counted by the month of their
 * first architecture test (the first commit with the dependency or the test file). December 2026
 * runs to the review date.
 */
export const adoptionGrowth: AdoptionMonth[] = [
  { month: '2025-10', added: 1, total: 1 },
  { month: '2025-11', added: 0, total: 1 },
  { month: '2025-12', added: 1, total: 2 },
  { month: '2026-01', added: 0, total: 2 },
  { month: '2026-02', added: 3, total: 5 },
  { month: '2026-03', added: 3, total: 8 },
  { month: '2026-04', added: 9, total: 17 },
  { month: '2026-05', added: 8, total: 25 },
  { month: '2026-06', added: 8, total: 33 },
  { month: '2026-07', added: 8, total: 41 },
  { month: '2026-08', added: 12, total: 53 },
  { month: '2026-09', added: 13, total: 66 },
  { month: '2026-10', added: 27, total: 93 },
  { month: '2026-11', added: 25, total: 118 },
  { month: '2026-12', added: 33, total: 151 },
];

export interface LibraryAdoption {
  /** The library's page slug, as in the project catalogue. */
  slug: string;
  name: string;
  repositories: number;
}

/** Public repositories per library. Libraries without a public user yet are left out. */
export const libraryAdoption: LibraryAdoption[] = [
  { slug: 'typescript', name: 'ArchUnitTS', repositories: 117 },
  { slug: 'python', name: 'ArchUnitPython', repositories: 29 },
  { slug: 'rust', name: 'ArchUnitRust', repositories: 21 },
  { slug: 'go', name: 'ArchUnitGo', repositories: 2 },
  { slug: 'ruby', name: 'ArchUnitRuby', repositories: 1 },
];

/** How the chart's dated repositories relate to every public repository found. */
export const adoptionTotals = {
  publicRepositories: 168,
  /** Repositories that list a library as a dependency without a test file, so without a date. */
  dependencyOnly: 17,
  /** Repositories that use two libraries and count once for each in the breakdown. */
  usingTwoLibraries: 2,
};

export const adopters: Adopter[] = [
  {
    name: 'Neo4j Labs',
    about: 'The incubator of Neo4j, the graph database company.',
    country: 'United States',
    libraries: ['ArchUnitTS'],
    repo: 'neo4j-labs/nams-plugins',
  },
  {
    name: 'ICTU',
    about: 'The Dutch government’s ICT foundation.',
    country: 'Netherlands',
    libraries: ['ArchUnitPython'],
    repo: 'ICTU/quality-time',
    moreRepos: 2,
  },
  {
    name: 'GRAIL lab, Université Laval',
    about: 'Machine learning research lab and maker of deepparse.',
    country: 'Canada',
    libraries: ['ArchUnitPython'],
    repo: 'GRAAL-Research/deepparse',
  },
  {
    name: 'Intealth',
    about: 'Parent of ECFMG, which certifies doctors trained abroad for US residency.',
    country: 'United States',
    libraries: ['ArchUnitTS'],
    repo: 'intealth-mda/axc',
  },
  {
    name: 'The Australian Greens',
    about: 'National political party.',
    country: 'Australia',
    libraries: ['ArchUnitTS'],
    repo: 'australiangreens/ag-arch-rules',
    moreRepos: 1,
  },
  {
    name: 'agridata.ch',
    about: 'Federal data platform for agriculture and food.',
    country: 'Switzerland',
    libraries: ['ArchUnitTS'],
    repo: 'agridata-ch/frontend',
  },
  {
    name: 'IT’IS Foundation',
    about: 'Research foundation behind the o²S²PARC platform.',
    country: 'Switzerland',
    libraries: ['ArchUnitTS'],
    repo: 'ITISFoundation/mmux_vite',
  },
  {
    name: 'Quix',
    about: 'IT consultancy in the Horsa group.',
    country: 'Italy',
    libraries: ['ArchUnitTS'],
    repo: 'quix-it/quix-quang',
  },
  {
    name: 'Stackable',
    about: 'Open-source data platform on Kubernetes.',
    country: 'Germany',
    libraries: ['ArchUnitTS'],
    repo: 'stackabletech/cockpit',
  },
  {
    name: 'Network Perspective',
    about: 'Developer experience analytics.',
    country: 'Poland',
    libraries: ['ArchUnitTS'],
    repo: 'Network-Perspective/OpenShrike',
  },
  {
    name: 'Miragon',
    about: 'Process automation consultancy and Camunda partner.',
    country: 'Germany',
    libraries: ['ArchUnitTS'],
    repo: 'Miragon/egon-core',
  },
  {
    name: 'Simnova',
    about: 'Software firm behind the CellixJS framework.',
    country: 'United States',
    libraries: ['ArchUnitTS'],
    repo: 'CellixJs/cellixjs',
    moreRepos: 6,
  },
  {
    name: 'Civic Tech DC',
    about: 'Volunteer civic tech group in Washington, DC.',
    country: 'United States',
    libraries: ['ArchUnitTS', 'ArchUnitPython'],
    repo: 'civictechdc/votecatcher',
  },
  {
    name: 'Hikari Systems',
    about: 'Software and LLM consultancy.',
    country: 'United Kingdom',
    libraries: ['ArchUnitRust'],
    repo: 'Hikari-Systems/conversation-data-service',
    moreRepos: 5,
  },
  {
    name: 'Ferni AI',
    about: 'Startup behind Ferni, a voice-first AI companion.',
    country: 'United States',
    libraries: ['ArchUnitTS'],
    repo: 'ferni-ai/voiceai',
  },
  {
    name: 'Missionary TECH Team',
    about: 'Non-profit that builds software for missionaries and ministries.',
    country: 'United States',
    libraries: ['ArchUnitTS'],
    repo: 'techteam25/JobPostings',
  },
  {
    name: 'Cloud Native Aix-Marseille',
    about: 'CNCF community group for cloud native engineers.',
    country: 'France',
    libraries: ['ArchUnitTS'],
    repo: 'cloud-native-aixmarseille/meetup-event-automation',
  },
  {
    name: 'Codesai',
    about: 'Software consultancy run as a cooperative.',
    country: 'Spain',
    libraries: ['ArchUnitTS'],
    repo: 'Codesai/practice_program_ts_audiense',
  },
  {
    name: 'Chalmers Sångkör',
    about: 'Student choir at Chalmers University, founded in 1870.',
    country: 'Sweden',
    libraries: ['ArchUnitTS'],
    repo: 'chalmers-choir/csk-hub',
  },
  {
    name: 'Thruput',
    about: 'Software consultancy that ships its engineering rules as an agent plugin.',
    country: 'Sweden',
    libraries: ['ArchUnitTS'],
    repo: 'thruput-io/agents',
  },
];
