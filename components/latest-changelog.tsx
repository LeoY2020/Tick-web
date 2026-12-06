import Link from 'next/link';
import { changelogEntries, platformName } from '@/lib/data';

export function LatestChangelog({ limit = 3 }: { limit?: number }) {
  return (
    <ul className="rule-list">
      {changelogEntries.slice(0, limit).map((entry) => (
        <li key={`${entry.commit}-${entry.date}`}>
          <span className="mono">{entry.date}</span>
          <div>
            <strong>
              {entry.version} · {entry.commit}
            </strong>
            <div className="muted" style={{ fontSize: 14, marginTop: 2 }}>
              {entry.changes.map((change) => change.text).join(' ')}
            </div>
            <div className="tag-row" style={{ marginTop: 8 }}>
              {entry.platforms.map((platform) => (
                <span className="badge" key={platform}>
                  {platformName(platform)}
                </span>
              ))}
            </div>
          </div>
        </li>
      ))}
      <li>
        <span className="mono">→</span>
        <Link href="/changelog" className="prose" style={{ textDecoration: 'underline' }}>
          Read the full changelog
        </Link>
      </li>
    </ul>
  );
}
