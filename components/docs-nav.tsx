'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { docsNav } from '@/lib/nav';

export function DocsNav({ variant }: { variant: 'sidebar' | 'subnav' }) {
  const pathname = usePathname();
  const isCurrent = (slug: string) => pathname === `/docs/${slug}` || pathname === `/docs/${slug}/`;

  if (variant === 'subnav') {
    return (
      <nav className="docs-subnav" aria-label="Documentation">
        {docsNav.flatMap((section) =>
          section.items.map((item) => (
            <Link key={item.slug} href={`/docs/${item.slug}`} aria-current={isCurrent(item.slug) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))
        )}
      </nav>
    );
  }

  return (
    <nav aria-label="Documentation">
      {docsNav.map((section) => (
        <div className="docs-sidebar-group" key={section.title}>
          <p className="docs-sidebar-title">{section.title}</p>
          {section.items.map((item) => (
            <Link key={item.slug} href={`/docs/${item.slug}`} aria-current={isCurrent(item.slug) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}
