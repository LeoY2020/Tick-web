import type { Metadata } from 'next';
import { MarkdownPage } from '@/components/doc-article';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Answers about licensing, data location, sync, native UI choices, HarmonyOS builds and AI providers.'
};

export default function FaqPage() {
  return <MarkdownPage slug="faq" />;
}
