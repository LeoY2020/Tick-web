import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';
import type { Doc, DocFrontmatter, TocItem } from '@/lib/types';

const frontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  navLabel: z.string().min(1),
  order: z.number().int().nonnegative()
});

const contentDir = path.join(process.cwd(), 'content', 'docs');

export function getDocSlugs(): string[] {
  return fs
    .readdirSync(contentDir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.replace(/\.md$/, ''))
    .sort();
}

export function getDoc(slug: string): Doc {
  const filePath = path.join(contentDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing content file: content/docs/${slug}.md`);
  }

  const raw = fs.readFileSync(filePath, 'utf8');
  const parsed = matter(raw);
  const result = frontmatterSchema.safeParse(parsed.data);

  if (!result.success) {
    throw new Error(
      `Invalid frontmatter in content/docs/${slug}.md. Required fields: title, description, navLabel, order.\n${JSON.stringify(
        result.error.issues,
        null,
        2
      )}`
    );
  }

  const frontmatter: DocFrontmatter = result.data;
  return { slug, frontmatter, body: parsed.content.trim() };
}
