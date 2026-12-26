import { describe, expect, it } from 'vitest';

import { deepDiveArticles, deepDiveBySlug } from '../src/data/deepDives';
import {
  cycleCodeByLanguage,
  ecosystemComparison,
  ingestionByLanguage,
  realTrace,
  resolutionByLanguage,
  rulesAndEvaluationByLanguage,
  tarjanSimulationSteps,
  testBoundaryByLanguage,
  walkthroughChapters,
  walkthroughLanguageById,
  walkthroughLanguages,
  type WalkthroughLanguageId,
} from '../src/data/howItWorks';

const expectedLanguages: WalkthroughLanguageId[] = [
  'typescript',
  'python',
  'rust',
  'ruby',
  'go',
  'zig',
  'dotnet',
  'java',
  'php',
];

describe('how-it-works walkthrough data', () => {
  it('supports all nine languages across every walkthrough stage', () => {
    expect(walkthroughLanguages.map((lang) => lang.id)).toEqual(expectedLanguages);

    for (const id of expectedLanguages) {
      expect(walkthroughLanguageById[id].id).toBe(id);

      const ingestion = ingestionByLanguage[id];
      expect(ingestion.steps).toHaveLength(3);
      expect(ingestion.code.split('\n').length).toBeGreaterThanOrEqual(8);
      expect(ingestion.limitationCopy.length).toBeGreaterThan(40);

      const resolution = resolutionByLanguage[id];
      expect(resolution.story).toHaveLength(4);
      expect(resolution.code.split('\n').length).toBeGreaterThanOrEqual(8);

      const rules = rulesAndEvaluationByLanguage[id];
      expect(rules.boundaryCode.length).toBeGreaterThan(60);
      expect(rules.cycleCode.length).toBeGreaterThan(50);
      expect(rules.evaluationCode.length).toBeGreaterThan(80);
      expect(rules.emptyGuardNote.length).toBeGreaterThan(40);

      const cycleCode = cycleCodeByLanguage[id];
      expect(cycleCode.code.split('\n').length).toBeGreaterThanOrEqual(8);
      expect(cycleCode.note.length).toBeGreaterThan(40);

      const boundary = testBoundaryByLanguage[id];
      expect(boundary.code.length).toBeGreaterThan(60);
      expect(boundary.sampleFailure.length).toBeGreaterThan(40);
    }
  });

  it('defines chapters, ecosystem matrix, Tarjan steps, and real captured trace cleanly', () => {
    expect(walkthroughChapters).toHaveLength(8);
    expect(new Set(walkthroughChapters.map((c) => c.id)).size).toBe(8);
    expect(ecosystemComparison).toHaveLength(expectedLanguages.length);
    expect(tarjanSimulationSteps).toHaveLength(6);
    expect(tarjanSimulationSteps.map((s) => s.step)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(realTrace).toHaveLength(17);
  });

  it('contains zero em-dashes in walkthrough copy', () => {
    const serialized = JSON.stringify({
      walkthroughLanguages,
      walkthroughChapters,
      ecosystemComparison,
      ingestionByLanguage,
      resolutionByLanguage,
      rulesAndEvaluationByLanguage,
      cycleCodeByLanguage,
      testBoundaryByLanguage,
      tarjanSimulationSteps,
      realTrace,
    });
    expect(serialized).not.toContain(String.fromCodePoint(0x2014));
  });
});

describe('how-it-works deep-dive articles', () => {
  it('provides three complete, uniquely slugged deep-dive pages', () => {
    expect(deepDiveArticles).toHaveLength(3);
    expect(deepDiveArticles.map((article) => article.slug)).toEqual([
      'caching-and-performance',
      'cycle-detection-internals',
      'cross-language-extraction',
    ]);

    for (const article of deepDiveArticles) {
      expect(deepDiveBySlug.get(article.slug)).toBe(article);
      expect(article.keyTakeaways.length).toBeGreaterThanOrEqual(3);
      expect(article.sections.length).toBeGreaterThanOrEqual(4);
      expect(new Set(article.sections.map((section) => section.id)).size).toBe(
        article.sections.length,
      );
    }
  });

  it('contains zero em-dashes in deep-dive articles', () => {
    expect(JSON.stringify(deepDiveArticles)).not.toContain(String.fromCodePoint(0x2014));
  });
});
