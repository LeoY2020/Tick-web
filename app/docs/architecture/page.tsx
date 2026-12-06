import type { Metadata } from 'next';
import { DocArticle } from '@/components/doc-article';

export const metadata: Metadata = {
  title: 'Architecture',
  description: 'Goals, the unlimited task tree, four task states and the recursive progress engine.'
};

export default function ArchitecturePage() {
  return <DocArticle slug="architecture" />;
}
