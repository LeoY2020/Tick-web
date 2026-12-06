import type { Metadata } from 'next';
import { MarkdownPage } from '@/components/doc-article';

export const metadata: Metadata = {
  title: 'License',
  description: 'The MIT license in plain language, plus the font licenses used by this site.'
};

export default function LicensesPage() {
  return <MarkdownPage slug="licenses" />;
}
