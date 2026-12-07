/**
 * GENERATED FILE — do not edit by hand.
 *
 * Written by scripts/fetch-stats.mjs, which runs as `pnpm prebuild`. Committed
 * on purpose: it is the source of truth for `next build`, so the build never
 * depends on the network, and these numbers ship inside the static HTML where
 * crawlers and AI search can actually read them.
 *
 * To refresh: `pnpm fetch-stats` (needs GITHUB_TOKEN, or a logged-in `gh`).
 *
 * Last fetched: 2026-12-07
 */
import type { CompanyStats } from './github-stats';

export const BAKED_STATS: Record<string, CompanyStats> = {
  atuin: {
    repo: {
      stars: 32_936,
      forks: 1_085,
      openIssues: 365,
      contributors: 367,
      license: 'MIT',
      language: 'Rust',
    },
    download: { kind: 'gh-releases', count: 2_008_688, period: 'total' },
  },
  'better-auth': {
    repo: {
      stars: 31_013,
      forks: 3_150,
      openIssues: 1_040,
      contributors: 1_018,
      license: 'MIT',
      language: 'TypeScript',
    },
    download: { kind: 'npm', count: 85_295_408, period: 'month' },
  },
  macrodata: {
    repo: {
      stars: 172,
      forks: 20,
      openIssues: 32,
      contributors: 6,
      license: 'Apache-2.0',
      language: 'Python',
    },
    download: { kind: 'pypi', count: 1_823, period: 'month' },
  },
  mastra: {
    repo: {
      stars: 30_062,
      forks: 3_193,
      openIssues: 763,
      contributors: 703,
      language: 'TypeScript',
    },
    download: { kind: 'npm', count: 14_948_837, period: 'month' },
  },
  pandasai: {
    repo: { stars: 23_981, forks: 2_347, openIssues: 25, contributors: 112, language: 'Python' },
    download: { kind: 'pypi', count: 36_531, period: 'month' },
  },
  pangolin: {
    repo: { stars: 24_152, forks: 893, openIssues: 148, contributors: 145, language: 'TypeScript' },
    download: { kind: 'docker', count: 7_653_478, period: 'total' },
  },
  paradev: {
    repo: {
      stars: 17_248,
      forks: 1_558,
      openIssues: 1_352,
      contributors: 174,
      license: 'MIT',
      language: 'TypeScript',
    },
    download: { kind: 'gh-installers', count: 238_154, period: 'total' },
  },
  pyannote: {
    repo: {
      stars: 10_882,
      forks: 1_151,
      openIssues: 44,
      contributors: 84,
      license: 'MIT',
      language: 'Jupyter Notebook',
    },
    download: { kind: 'pypi', count: 1_329_789, period: 'month' },
  },
  sourcebot: {
    repo: {
      stars: 4_055,
      forks: 386,
      openIssues: 95,
      contributors: 66,
      license: 'MIT',
      language: 'Python',
    },
    download: { kind: 'ghcr', count: 1_631_862, period: 'total' },
  },
  twenty: {
    repo: {
      stars: 61_975,
      forks: 10_333,
      openIssues: 161,
      contributors: 809,
      language: 'TypeScript',
    },
    download: { kind: 'docker', count: 3_816_351, period: 'total' },
  },
  whitecircle: {
    repo: {
      stars: 82,
      forks: 9,
      openIssues: 4,
      contributors: 9,
      license: 'Apache-2.0',
      language: 'Python',
    },
    download: null,
  },
  zml: {
    repo: {
      stars: 4_526,
      forks: 224,
      openIssues: 75,
      contributors: 43,
      license: 'Apache-2.0',
      language: 'Zig',
    },
    download: { kind: 'docker', count: 15_788, period: 'total' },
  },
} as const;
