import type { Metadata } from 'next';
import { DocArticle } from '@/components/doc-article';

export const metadata: Metadata = {
  title: 'Android skins',
  description: 'The eight compile-time Android themes, their stable identifiers and the shared Kotlin codebase.'
};

export default function AndroidSkinsPage() {
  return <DocArticle slug="android-skins" />;
}
