import platformsRaw from '@/data/platforms.json';
import skinsRaw from '@/data/android-skins.json';
import aiRaw from '@/data/ai.json';
import changelogRaw from '@/data/changelog.json';
import siteRaw from '@/data/site.json';
import type { ZodType } from 'zod';
import {
  aiFileSchema,
  changelogFileSchema,
  platformsFileSchema,
  siteFileSchema,
  skinsFileSchema,
  type AiPlatformRow,
  type AiTier,
  type ChangelogEntry,
  type Platform,
  type Skin,
  type SiteInfo
} from '@/lib/types';

function parseFile<T>(name: string, schema: ZodType<T>, raw: unknown): T {
  const result = schema.safeParse(raw);
  if (!result.success) {
    throw new Error(
      `Invalid ${name}. Fix the data file before building:\n${JSON.stringify(result.error.issues, null, 2)}`
    );
  }
  return result.data;
}

const platformsData = parseFile('data/platforms.json', platformsFileSchema, platformsRaw);
const skinsData = parseFile('data/android-skins.json', skinsFileSchema, skinsRaw);
const aiData = parseFile('data/ai.json', aiFileSchema, aiRaw);
const changelogData = parseFile('data/changelog.json', changelogFileSchema, changelogRaw);
const siteData = parseFile('data/site.json', siteFileSchema, siteRaw);

export const platforms: Platform[] = platformsData.platforms;
export const skins: Skin[] = skinsData.skins;
export const skinsNote: string = skinsData.note;
export const aiTiers: AiTier[] = aiData.tiers;
export const aiPlatformRows: AiPlatformRow[] = aiData.platformRows;
export const aiProviders: string[] = aiData.providers;
export const aiCapabilities: string[] = aiData.capabilities;
export const site: SiteInfo = siteData;

export const changelogEntries: ChangelogEntry[] = [...changelogData.entries].sort((a, b) =>
  a.date < b.date ? 1 : a.date > b.date ? -1 : 0
);

export const latestEntry: ChangelogEntry = changelogEntries[0];

export function platformName(id: string): string {
  if (id === 'shared') return 'Shared';
  return platforms.find((platform) => platform.id === id)?.name ?? id;
}

export function platformById(id: string): Platform | undefined {
  return platforms.find((platform) => platform.id === id);
}

export function tierById(id: string): AiTier | undefined {
  return aiTiers.find((tier) => tier.id === id);
}
