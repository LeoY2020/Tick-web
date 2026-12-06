import type { Metadata } from 'next';
import { DocArticle } from '@/components/doc-article';

export const metadata: Metadata = {
  title: 'AI integration',
  description: 'Embedded, optional and self-configured AI tiers across Tick platforms.'
};

export default function AiPage() {
  return <DocArticle slug="ai" />;
}
