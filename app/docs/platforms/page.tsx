import type { Metadata } from 'next';
import { DocArticle } from '@/components/doc-article';

export const metadata: Metadata = {
  title: 'Platform guide',
  description: 'The engineering structure, dependencies and build output of all six Tick implementations.'
};

export default function PlatformsPage() {
  return <DocArticle slug="platforms" />;
}
