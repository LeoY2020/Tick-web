import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export const metadata: Metadata = {
  title: {
    default: 'Tick — Documentation',
    template: '%s · Tick Documentation'
  },
  description:
    'Documentation for Tick, an MIT-licensed cross-platform todo app with a goal and unlimited task tree model, implemented natively for iOS, macOS, Android, Windows, HarmonyOS and Linux.',
  openGraph: {
    title: 'Tick — Documentation',
    description:
      'One app, six native implementations. Installation, architecture, Android skins, AI integration and changelog for Tick.',
    type: 'website'
  }
};

const themeScript = `(function(){try{var t=localStorage.getItem('tick-theme')||'system';var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);document.documentElement.dataset.theme=t;}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
