import Link from 'next/link';
import { getDoc } from '@/lib/content';
import { extractToc } from '@/lib/markdown';
import { docsOrder } from '@/lib/nav';
import { Prose } from '@/components/prose';

export function DocArticle({ slug }: { slug: string }) {
  const doc = getDoc(slug);
  const toc = extractToc(doc.body);
  const index = docsOrder.findIndex((item) => item.slug === slug);
  const previous = index > 0 ? docsOrder[index - 1] : undefined;
  const next = index >= 0 && index < docsOrder.length - 1 ? docsOrder[index + 1] : undefined;

  return (
    <div className="doc-grid">
      <article>
        <header className="doc-header">
          <p className="eyebrow">Documentation</p>
          <h1>{doc.frontmatter.title}</h1>
          <p>{doc.frontmatter.description}</p>
        </header>

        <Prose markdown={doc.body} />

        <nav className="doc-pager" aria-label="Documentation pagination">
          <div>
            {previous ? (
              <Link href={`/docs/${previous.slug}`}>
                <span>Previous</span>
                {previous.label}
              </Link>
            ) : null}
          </div>
          <div style={{ textAlign: 'right' }}>
            {next ? (
              <Link href={`/docs/${next.slug}`}>
                <span>Next</span>
                {next.label}
              </Link>
            ) : null}
          </div>
        </nav>
      </article>

      {toc.length > 0 ? (
        <aside className="toc" aria-label="On this page">
          <p className="docs-sidebar-title">On this page</p>
          {toc.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={item.depth === 3 ? 'depth-3' : undefined}>
              {item.text}
            </a>
          ))}
        </aside>
      ) : null}
    </div>
  );
}

export function MarkdownPage({ slug }: { slug: string }) {
  const doc = getDoc(slug);
  const toc = extractToc(doc.body);

  return (
    <div className="wrap" style={{ paddingTop: 56, paddingBottom: 84 }}>
      <div className="doc-grid">
        <article>
          <header className="doc-header">
            <p className="eyebrow">Tick documentation</p>
            <h1>{doc.frontmatter.title}</h1>
            <p>{doc.frontmatter.description}</p>
          </header>
          <Prose markdown={doc.body} />
        </article>

        {toc.length > 0 ? (
          <aside className="toc" aria-label="On this page">
            <p className="docs-sidebar-title">On this page</p>
            {toc.map((item) => (
              <a key={item.id} href={`#${item.id}`} className={item.depth === 3 ? 'depth-3' : undefined}>
                {item.text}
              </a>
            ))}
          </aside>
        ) : null}
      </div>
    </div>
  );
}
