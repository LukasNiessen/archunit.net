import { existsSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { earthGrid } from '../src/data/earthGrid';
import {
  chainErosion,
  costRatios,
  modelTable,
  relatedStudies,
  studyBibtex,
  studyPaper,
  studyPractices,
  studyProjects,
  studyResults,
  studyScale,
  violationTable,
} from '../src/data/study';

const percent = (count: number, total: number) => `${((count / total) * 100).toFixed(1)}%`;
const sumFraction = (fractions: string[]) =>
  fractions.reduce(
    (total, fraction) => {
      const [count, of] = fraction.split('/').map((part) => Number(part.trim()));
      return { count: total.count + (count ?? 0), of: total.of + (of ?? 0) };
    },
    { count: 0, of: 0 },
  );

describe('agent study data', () => {
  it('keeps the headline rates consistent with their counts', () => {
    expect(studyResults.ticketRateWithout).toBe(
      percent(studyResults.ticketsBrokenWithout, studyResults.ticketsPerCondition),
    );
    expect(studyResults.highPressureWithout).toBe(percent(5, studyResults.highPressureTickets));
    expect(studyResults.chainsBrokenWithout / studyResults.chainPairs).toBe(0.25);
    expect(studyResults.chainsBrokenWith).toBe(0);
    expect(studyResults.ticketsBrokenWith).toBe(0);
    expect(studyResults.tampering).toBe(0);
  });

  it('matches the chain erosion figure to the results', () => {
    expect(chainErosion.total).toBe(studyResults.chainPairs);
    expect(chainErosion.without.at(-1)).toBe(studyResults.chainsBrokenWithout);
    expect(chainErosion.with.every((value) => value === 0)).toBe(true);
    expect(chainErosion.labels).toHaveLength(chainErosion.without.length);
    // Erosion never shrinks: no later ticket repaired a violation.
    chainErosion.without.slice(1).forEach((value, index) => {
      expect(value).toBeGreaterThanOrEqual(chainErosion.without[index] ?? 0);
    });
  });

  it('adds the per-model table up to the totals in the summary table', () => {
    const core = modelTable.filter((row) => row.generation !== 'sweep');
    const sweep = modelTable.filter((row) => row.generation === 'sweep');
    expect(core).toHaveLength(studyScale.coreModels);
    expect(modelTable).toHaveLength(studyScale.modelConfigurations);

    const coreVisible = sumFraction(core.map((row) => row.visibleA));
    expect(`${coreVisible.count} / ${coreVisible.of}`).toBe(
      violationTable.find((row) => row.label === 'All core tickets')?.without,
    );
    expect(sumFraction(core.map((row) => row.visibleT)).count).toBe(0);

    const sweepVisible = sumFraction(sweep.map((row) => row.visibleA));
    expect(`${sweepVisible.count} / ${sweepVisible.of}`).toBe(
      violationTable.find((row) => row.label.startsWith('Sweep'))?.without,
    );

    const heldOutWithout = sumFraction(core.map((row) => row.heldOutA));
    const heldOutWith = sumFraction(core.map((row) => row.heldOutT));
    expect(heldOutWithout.count).toBe(heldOutWith.count);
    expect(percent(heldOutWithout.count, heldOutWithout.of)).toBe(studyResults.heldOutRate);
  });

  it('reports the cost ratio exactly as the forest plot shows it', () => {
    const cost = costRatios.find((row) => row.label === 'List-price cost');
    expect(cost?.ratio.toFixed(2)).toBe(studyResults.costRatio);
    expect(`${cost?.low.toFixed(2)} to ${cost?.high.toFixed(2)}`).toBe(studyResults.costInterval);
    const tokens = costRatios.find((row) => row.label === 'Tokens');
    expect(tokens?.ratio.toFixed(2)).toBe(studyResults.tokenRatio);
    for (const row of costRatios) {
      expect(row.low).toBeLessThanOrEqual(row.ratio);
      expect(row.high).toBeGreaterThanOrEqual(row.ratio);
    }
  });

  it('links the paper, its page previews and its sources', () => {
    expect(existsSync(path.join('public', studyPaper.pdfPath))).toBe(true);
    for (const page of ['01', '05', '08', '10']) {
      expect(existsSync(path.join('public', 'research', `paper-page-${page}.jpg`))).toBe(true);
    }
    expect(studyPaper.path).toBe(`/research/${studyPaper.slug}/`);
    expect(studyPaper.authors).toHaveLength(3);
    expect(studyBibtex).toContain(studyPaper.path);
    expect(studyProjects).toHaveLength(studyScale.projects);
    expect(studyPractices.length).toBeGreaterThanOrEqual(5);
    for (const study of relatedStudies) {
      expect(study.url).toMatch(/^https:\/\/arxiv\.org\/abs\/\d{4}\.\d{5}$/);
    }
  });
});

describe('earth grid', () => {
  const bytes = Buffer.from(earthGrid.data, 'base64');
  const cellAt = (lat: number, lon: number) => {
    const x = Math.min(earthGrid.width - 1, Math.floor(((lon + 180) / 360) * earthGrid.width));
    const y = Math.min(earthGrid.height - 1, Math.floor(((90 - lat) / 180) * earthGrid.height));
    const index = y * earthGrid.width + x;
    return ((bytes[index >> 2] ?? 0) >> (6 - 2 * (index & 3))) & 3;
  };

  it('packs two bits for every cell of the map', () => {
    expect(bytes.length).toBe((earthGrid.width * earthGrid.height) / 4);
  });

  it('marks land, water and city lights where they are', () => {
    expect(cellAt(48.14, 11.58)).toBeGreaterThanOrEqual(2);
    expect(cellAt(0, -150)).toBe(0);
    expect(cellAt(-25, 135)).toBeGreaterThanOrEqual(1);

    const counts = [0, 0, 0, 0];
    for (let cell = 0; cell < earthGrid.width * earthGrid.height; cell += 1) {
      const level = ((bytes[cell >> 2] ?? 0) >> (6 - 2 * (cell & 3))) & 3;
      counts[level] = (counts[level] ?? 0) + 1;
    }
    const land = (counts[1] ?? 0) + (counts[2] ?? 0) + (counts[3] ?? 0);
    expect(land / (earthGrid.width * earthGrid.height)).toBeGreaterThan(0.25);
    expect(land / (earthGrid.width * earthGrid.height)).toBeLessThan(0.45);
    expect(counts[3]).toBeGreaterThan(50);
  });
});
