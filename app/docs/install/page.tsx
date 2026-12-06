import type { Metadata } from 'next';
import { DocArticle } from '@/components/doc-article';

export const metadata: Metadata = {
  title: 'Install and build',
  description: 'Install Tick and build each native client, including the Windows and HarmonyOS special cases.'
};

export default function InstallPage() {
  return <DocArticle slug="install" />;
}
