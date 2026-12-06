import type { Metadata } from 'next';
import { MarkdownPage } from '@/components/doc-article';

export const metadata: Metadata = {
  title: 'Contributing',
  description: 'Branch flow, commit conventions, platform tests and the review checklist for Tick.'
};

export default function ContributingPage() {
  return <MarkdownPage slug="contributing" />;
}
