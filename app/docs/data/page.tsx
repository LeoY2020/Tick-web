import type { Metadata } from 'next';
import { DocArticle } from '@/components/doc-article';

export const metadata: Metadata = {
  title: 'Data and backup',
  description: 'Where Tick stores goals and tasks on each platform, how backup works and what stays local.'
};

export default function DataPage() {
  return <DocArticle slug="data" />;
}
