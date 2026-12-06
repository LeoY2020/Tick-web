export type DocsNavItem = {
  slug: string;
  label: string;
};

export type DocsNavSection = {
  title: string;
  items: DocsNavItem[];
};

export const docsNav: DocsNavSection[] = [
  {
    title: 'Start',
    items: [
      { slug: 'install', label: 'Install & build' },
      { slug: 'platforms', label: 'Platform guide' }
    ]
  },
  {
    title: 'Build & intelligence',
    items: [
      { slug: 'android-skins', label: 'Android skins' },
      { slug: 'ai', label: 'AI integration' }
    ]
  },
  {
    title: 'Internals',
    items: [
      { slug: 'architecture', label: 'Architecture' },
      { slug: 'data', label: 'Data & backup' }
    ]
  }
];

export const docsOrder: DocsNavItem[] = docsNav.flatMap((section) => section.items);

export const topNav = [
  { href: '/docs/install', label: 'Docs' },
  { href: '/docs/platforms', label: 'Platforms' },
  { href: '/changelog', label: 'Changelog' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contributing', label: 'Contributing' },
  { href: '/download', label: 'Download' }
];
