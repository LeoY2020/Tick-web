import { z } from 'zod';

export const platformIdSchema = z.enum([
  'ios',
  'macos',
  'android',
  'windows',
  'harmonyos',
  'linux'
]);

export const platformSchema = z.object({
  id: platformIdSchema,
  name: z.string().min(1),
  directory: z.string().min(2),
  language: z.string().min(1),
  framework: z.string().min(1),
  designLanguage: z.string().min(1),
  ciWorkflow: z.string().min(1),
  ciRunner: z.string().min(1),
  artifact: z.string().min(1),
  buildCommand: z.string().min(1),
  aiTier: z.enum(['embedded', 'optional', 'self']),
  dataLayer: z.string().min(1)
});

export const platformsFileSchema = z.object({
  platforms: z.array(platformSchema).length(6)
});

export const skinSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  hex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
  translucent: z.boolean(),
  note: z.string().min(1)
});

export const skinsFileSchema = z.object({
  skins: z.array(skinSchema).length(8),
  note: z.string().min(1)
});

export const aiTierSchema = z.object({
  id: z.enum(['embedded', 'optional', 'self']),
  label: z.string().min(1),
  summary: z.string().min(1)
});

export const aiPlatformRowSchema = z.object({
  platformId: platformIdSchema,
  tier: z.enum(['embedded', 'optional', 'self']),
  assistant: z.string().min(1),
  apiKeyRequired: z.boolean(),
  note: z.string().min(1)
});

export const aiFileSchema = z.object({
  tiers: z.array(aiTierSchema).length(3),
  platformRows: z.array(aiPlatformRowSchema).length(6),
  providers: z.array(z.string().min(1)).min(1),
  capabilities: z.array(z.string().min(1)).min(1)
});

export const changeTypeSchema = z.enum(['Added', 'Fixed', 'Changed']);

export const changelogEntrySchema = z.object({
  version: z.string().min(1),
  commit: z.string().regex(/^[0-9a-f]{7,40}$/),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  platforms: z.array(z.string().min(1)).min(1),
  changes: z
    .array(
      z.object({
        type: changeTypeSchema,
        text: z.string().min(1)
      })
    )
    .min(1)
});

export const changelogFileSchema = z.object({
  entries: z.array(changelogEntrySchema).min(1)
});

export const siteFileSchema = z.object({
  repoUrl: z.string().url(),
  licenseUrl: z.string().url(),
  codeOfConductUrl: z.string().url(),
  netlifyUrl: z.string().url(),
  repoLabel: z.string().min(1)
});

export type Platform = z.infer<typeof platformSchema>;
export type PlatformId = z.infer<typeof platformIdSchema>;
export type Skin = z.infer<typeof skinSchema>;
export type AiTier = z.infer<typeof aiTierSchema>;
export type AiPlatformRow = z.infer<typeof aiPlatformRowSchema>;
export type ChangeType = z.infer<typeof changeTypeSchema>;
export type ChangelogEntry = z.infer<typeof changelogEntrySchema>;
export type SiteInfo = z.infer<typeof siteFileSchema>;

export type DocFrontmatter = {
  title: string;
  description: string;
  navLabel: string;
  order: number;
};

export type TocItem = {
  id: string;
  text: string;
  depth: 2 | 3;
};

export type Doc = {
  slug: string;
  frontmatter: DocFrontmatter;
  body: string;
};
