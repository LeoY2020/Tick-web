import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const root = process.cwd();
const contentDir = path.join(root, 'content', 'docs');
const errors = [];

const requiredFields = ['title', 'description', 'navLabel', 'order'];
const bannedPatterns = [
  { label: 'Buy', regex: /\bBuy\b/ },
  { label: 'Pricing', regex: /\bPricing\b/i },
  { label: 'Upgrade', regex: /\bUpgrade\b/i },
  { label: 'Pro', regex: /\bPro\b/ },
  { label: 'Enterprise', regex: /\bEnterprise\b/i },
  { label: 'subscription', regex: /\bsubscription(s)?\b/i },
  { label: 'donate/donation', regex: /\bdonat(e|ion|ions)\b/i },
  { label: 'sponsor', regex: /\bsponsor(ed|ship|s)?\b/i },
  { label: 'Lorem ipsum', regex: /lorem ipsum/i },
  { label: 'placeholder', regex: /\bplaceholder\b/i }
];

function stripMarkdown(text) {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_~|-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function countWords(text) {
  return stripMarkdown(text).split(/\s+/).filter(Boolean).length;
}

const files = fs.readdirSync(contentDir).filter((file) => file.endsWith('.md'));

if (files.length === 0) {
  errors.push('content/docs contains no Markdown files.');
}

for (const file of files) {
  const raw = fs.readFileSync(path.join(contentDir, file), 'utf8');
  const parsed = matter(raw);

  for (const field of requiredFields) {
    if (parsed.data[field] === undefined || parsed.data[field] === '') {
      errors.push(`content/docs/${file}: missing frontmatter field "${field}".`);
    }
  }

  if (typeof parsed.data.order !== 'number') {
    errors.push(`content/docs/${file}: frontmatter "order" must be a number.`);
  }

  const words = countWords(parsed.content);
  if (words < 400) {
    errors.push(`content/docs/${file}: only ${words} words; every page needs at least 400.`);
  }

  const haystack = `${parsed.data.title}\n${parsed.data.description}\n${parsed.content}`;
  for (const pattern of bannedPatterns) {
    if (pattern.regex.test(haystack)) {
      errors.push(`content/docs/${file}: contains prohibited term "${pattern.label}".`);
    }
  }
}

const forbiddenFiles = ['netlify.toml', 'vercel.json', 'staticwebapp.config.json'];
for (const file of forbiddenFiles) {
  if (fs.existsSync(path.join(root, file))) {
    errors.push(`Remove ${file}: the project must not contain deployment configuration.`);
  }
}

const workflowsDir = path.join(root, '.github', 'workflows');
if (fs.existsSync(workflowsDir)) {
  const workflowFiles = fs.readdirSync(workflowsDir);
  for (const file of workflowFiles) {
    if (/deploy/i.test(file)) {
      errors.push(`.github/workflows/${file}: deployment workflows are not allowed in this project.`);
    }
  }
}

if (errors.length > 0) {
  console.error('\nContent validation failed:\n');
  for (const error of errors) console.error(`  - ${error}`);
  console.error('');
  process.exit(1);
}

const totalWords = files.reduce((sum, file) => {
  const parsed = matter(fs.readFileSync(path.join(contentDir, file), 'utf8'));
  return sum + countWords(parsed.content);
}, 0);

console.log(`Content validation passed: ${files.length} Markdown pages, ${totalWords} words total.`);
