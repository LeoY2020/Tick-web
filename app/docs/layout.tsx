import { DocsNav } from '@/components/docs-nav';

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="wrap docs-layout">
      <aside className="docs-sidebar">
        <DocsNav variant="sidebar" />
      </aside>
      <div>
        <DocsNav variant="subnav" />
        {children}
      </div>
    </div>
  );
}
