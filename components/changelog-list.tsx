'use client';

import { useMemo, useState } from 'react';
import type { ChangeType, ChangelogEntry } from '@/lib/types';

const platformLabels: Record<string, string> = {
  ios: 'iOS',
  macos: 'macOS',
  android: 'Android',
  windows: 'Windows',
  harmonyos: 'HarmonyOS',
  linux: 'Linux',
  shared: 'Shared'
};

const typeOptions: Array<'All' | ChangeType> = ['All', 'Added', 'Fixed', 'Changed'];

export function ChangelogList({ entries }: { entries: ChangelogEntry[] }) {
  const [platform, setPlatform] = useState<string>('All');
  const [type, setType] = useState<'All' | ChangeType>('All');

  const platformOptions = useMemo(() => {
    const values = new Set<string>();
    entries.forEach((entry) => entry.platforms.forEach((item) => values.add(item)));
    return ['All', ...Array.from(values)];
  }, [entries]);

  const filtered = useMemo(
    () =>
      entries.filter((entry) => {
        const platformMatch = platform === 'All' || entry.platforms.includes(platform);
        const typeMatch = type === 'All' || entry.changes.some((change) => change.type === type);
        return platformMatch && typeMatch;
      }),
    [entries, platform, type]
  );

  return (
    <div>
      <div className="changelog-filters" aria-label="Filter changelog by platform">
        {platformOptions.map((option) => (
          <button
            key={option}
            type="button"
            className="filter-chip"
            aria-pressed={platform === option}
            onClick={() => setPlatform(option)}
          >
            {option === 'All' ? 'All platforms' : platformLabels[option] ?? option}
          </button>
        ))}
      </div>

      <div className="changelog-filters" aria-label="Filter changelog by change type">
        {typeOptions.map((option) => (
          <button
            key={option}
            type="button"
            className="filter-chip"
            aria-pressed={type === option}
            onClick={() => setType(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <div>
        {filtered.map((entry) => (
          <article className="changelog-entry" key={`${entry.commit}-${entry.date}`}>
            <div className="changelog-meta">
              <span className="changelog-version">{entry.version}</span>
              <span>{entry.date}</span>
              <span>{entry.commit}</span>
            </div>

            <div className="changelog-body">
              <div className="tag-row" style={{ marginBottom: 10 }}>
                {entry.platforms.map((item) => (
                  <span className="badge" key={item}>
                    {platformLabels[item] ?? item}
                  </span>
                ))}
              </div>
              <ul className="change-list">
                {entry.changes.map((change, index) => (
                  <li key={`${change.type}-${index}`}>
                    <span className={`change-type ${change.type.toLowerCase()}`}>{change.type}</span>
                    {change.text}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="muted" style={{ padding: '28px 0' }}>
          No entries match this filter.
        </p>
      ) : null}
    </div>
  );
}
