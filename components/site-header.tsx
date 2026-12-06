'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { topNav } from '@/lib/nav';
import { site } from '@/lib/data';
import { ThemeToggle } from '@/components/theme-toggle';

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function isActive(href: string) {
    if (href === '/docs/install') return pathname.startsWith('/docs');
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="site-header">
      <div className="wrap">
        <div className="header-inner">
          <Link href="/" className="brand" aria-label="Tick documentation home">
            <Image src="/tick.png" alt="" width={30} height={30} priority />
            <span>Tick</span>
          </Link>

          <nav className="nav-desktop" aria-label="Primary">
            {topNav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>
                {item.label}
              </Link>
            ))}
            <a href={site.repoUrl} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </nav>

          <div className="header-tools">
            <a className="icon-button repo-link" href={site.repoUrl} target="_blank" rel="noreferrer">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6a11.5 11.5 0 0 0 7.9-10.9A11.5 11.5 0 0 0 12 .5Z" />
              </svg>
              <span>{site.repoLabel}</span>
            </a>
            <ThemeToggle />
            <button
              type="button"
              className="icon-button nav-mobile-toggle"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>
      </div>

      <div id="mobile-nav" className={`mobile-panel ${open ? 'is-open' : ''}`}>
        <div className="wrap">
          {topNav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <a href={site.repoUrl} target="_blank" rel="noreferrer">
            GitHub repository ↗
          </a>
        </div>
      </div>
    </header>
  );
}
