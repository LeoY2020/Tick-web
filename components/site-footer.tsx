import Link from 'next/link';
import { site } from '@/lib/data';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand">
              <span>Tick</span>
            </Link>
            <p>A cross-platform todo app built on goals and an unlimited task tree. Documentation for the open-source project.</p>
            <a
              className="footer-badge"
              href={site.netlifyUrl}
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="https://www.netlify.com/img/global/badges/netlify-color-accent.svg"
                alt="Deploys by Netlify"
                width={134}
                height={32}
                loading="lazy"
              />
            </a>
          </div>

          <nav className="footer-links" aria-label="Project links">
            <a href={site.netlifyUrl} target="_blank" rel="noreferrer">
              This site is powered by Netlify
            </a>
            <a href={site.licenseUrl} target="_blank" rel="noreferrer">
              MIT licensed
            </a>
            <a href={site.codeOfConductUrl} target="_blank" rel="noreferrer">
              Code of Conduct
            </a>
          </nav>
        </div>

        <div className="footer-meta">
          <span>Free and open source under the MIT license.</span>
          <span>{site.repoLabel}</span>
        </div>
      </div>
    </footer>
  );
}
