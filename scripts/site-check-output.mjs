import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outDir = path.join(root, 'out');
const errors = [];

if (!fs.existsSync(outDir)) {
  console.error('out/ directory is missing. Run next build before this check.');
  process.exit(1);
}

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const allFiles = walk(outDir);
const htmlFiles = allFiles.filter((file) => file.endsWith('.html'));

const routes = Array.from(
  new Set(
    htmlFiles
      .map((file) => {
        const relative = path.relative(outDir, file).replace(/\\/g, '/');
        if (relative === 'index.html') return '/';
        if (relative === '404.html' || relative.startsWith('404/')) return null;
        if (relative.startsWith('_')) return null;
        return `/${relative.replace(/\/index\.html$/, '')}`;
      })
      .filter(Boolean)
  )
).sort();

function existsForHref(href) {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean.startsWith('/')) return true;

  const withoutSlash = clean.replace(/^\//, '');
  const candidates = [path.join(outDir, withoutSlash)];

  if (clean === '/') {
    candidates.push(path.join(outDir, 'index.html'));
  } else {
    const normalized = clean.replace(/\/$/, '');
    candidates.push(path.join(outDir, `${normalized.slice(1)}.html`));
    candidates.push(path.join(outDir, normalized.slice(1), 'index.html'));
  }
  return candidates.some((candidate) => fs.existsSync(candidate));
}

const footerChecks = [
  { label: 'Netlify footer', text: 'This site is powered by Netlify', href: 'https://www.netlify.com' },
  {
    label: 'MIT footer',
    text: 'MIT licensed',
    href: 'https://github.com/LeoY2020/Tick/blob/main/LICENSE'
  },
  {
    label: 'Code of Conduct footer',
    text: 'Code of Conduct',
    href: 'https://github.com/LeoY2020/Tick/blob/main/CODE_OF_CONDUCT.md'
  }
];

for (const file of htmlFiles) {
  const relative = path.relative(outDir, file).replace(/\\/g, '/');
  const is404 = relative === '404.html' || relative.startsWith('404/');
  const html = fs.readFileSync(file, 'utf8');

  const hrefs = Array.from(html.matchAll(/href="([^"]+)"/g)).map((match) => match[1]);
  for (const href of hrefs) {
    if (!href.startsWith('/')) continue;
    if (href.startsWith('//')) continue;
    if (!existsForHref(href)) {
      errors.push(`${relative}: broken internal link -> ${href}`);
    }
  }

  for (const check of footerChecks) {
    if (!html.includes(check.text) || !html.includes(check.href)) {
      errors.push(`${relative}: missing footer item "${check.label}".`);
    }
  }

  if (!is404) {
    const main = /<main[^>]*>([\s\S]*?)<\/main>/i.exec(html);
    if (!main) {
      errors.push(`${relative}: missing <main> landmark.`);
    } else {
      const text = main[1]
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&[a-z]+;/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      const words = text.split(/\s+/).filter(Boolean).length;
      if (words < 400) {
        errors.push(`${relative}: main content has only ${words} words; at least 400 are required.`);
      }
    }
  }
}

for (const forbidden of ['netlify.toml', 'vercel.json']) {
  if (fs.existsSync(path.join(root, forbidden))) {
    errors.push(`Forbidden deployment file present: ${forbidden}`);
  }
}

if (errors.length > 0) {
  console.error('\nOutput checks failed:\n');
  for (const error of errors) console.error(`  - ${error}`);
  console.error('');
  process.exit(1);
}

console.log('\nStatic export pages:');
routes.forEach((route, index) => {
  console.log(`  ${String(index + 1).padStart(2, '0')}. ${route}`);
});
console.log(`\nOutput checks passed: ${routes.length} HTML pages, no broken internal links, footer complete.`);
