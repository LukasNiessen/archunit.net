import { describe, expect, it } from 'vitest';

import {
  adopters,
  adoptersSnapshot,
  adoptionGrowth,
  adoptionTotals,
  libraryAdoption,
} from '../src/data/adopters';
import { projectBySlug, projects } from '../src/data/projects';

describe('who uses ArchUnit', () => {
  it('lists a selection of twenty organizations, each once', () => {
    expect(adopters).toHaveLength(20);
    expect(new Set(adopters.map((adopter) => adopter.name)).size).toBe(adopters.length);
    expect(new Set(adopters.map((adopter) => adopter.repo)).size).toBe(adopters.length);
  });

  it('backs every listing with a public repository and a library from the family', () => {
    const libraryNames = new Set(projects.map((project) => project.name));
    for (const adopter of adopters) {
      expect(adopter.repo).toMatch(/^[\w.-]+\/[\w.-]+$/);
      expect(adopter.libraries.length).toBeGreaterThan(0);
      for (const library of adopter.libraries) {
        expect(libraryNames.has(library)).toBe(true);
      }
      if (adopter.moreRepos !== undefined) {
        expect(adopter.moreRepos).toBeGreaterThan(0);
      }
    }
  });

  it('keeps each description to one short, neutral line', () => {
    for (const adopter of adopters) {
      expect(adopter.about.length).toBeLessThanOrEqual(80);
      expect(adopter.about).toMatch(/\.$/);
      expect(adopter.country.length).toBeGreaterThan(2);
      expect(`${adopter.name} ${adopter.about}`).not.toContain(String.fromCodePoint(0x2014));
    }
  });

  it('dates the compilation', () => {
    expect(adoptersSnapshot.compiled).toBe('December 2026');
    expect(adoptersSnapshot.reviewedOn).toMatch(/^2026-12-\d{2}$/);
    expect(adoptersSnapshot.reviewedOnLabel).toMatch(/^December \d{1,2}, 2026$/);
  });
});

describe('public adoption growth', () => {
  it('runs month by month, with each total the sum of the months so far', () => {
    let total = 0;
    adoptionGrowth.forEach((entry, index) => {
      total += entry.added;
      expect(entry.added).toBeGreaterThanOrEqual(0);
      expect(entry.total).toBe(total);
      if (index > 0) {
        const previous = new Date(adoptionGrowth[index - 1]!.month + '-01T00:00:00Z');
        previous.setUTCMonth(previous.getUTCMonth() + 1);
        expect(entry.month).toBe(previous.toISOString().slice(0, 7));
      }
    });
    expect(adoptionGrowth[0]).toEqual({ month: '2025-10', added: 1, total: 1 });
    expect(adoptionGrowth.at(-1)?.total).toBe(151);
  });

  it('breaks the public repositories down by library, leaving out libraries without users', () => {
    expect(libraryAdoption.map((library) => library.name)).toEqual([
      'ArchUnitTS',
      'ArchUnitPython',
      'ArchUnitRust',
      'ArchUnitGo',
      'ArchUnitRuby',
    ]);
    for (const library of libraryAdoption) {
      expect(library.repositories).toBeGreaterThan(0);
      expect(projectBySlug.get(library.slug)?.name).toBe(library.name);
    }
  });

  it('reconciles the chart with the breakdown', () => {
    const counted = libraryAdoption.reduce((sum, library) => sum + library.repositories, 0);
    expect(counted).toBe(adoptionTotals.publicRepositories + adoptionTotals.usingTwoLibraries);
    expect(adoptionTotals.publicRepositories - adoptionTotals.dependencyOnly).toBe(
      adoptionGrowth.at(-1)?.total,
    );
  });
});
