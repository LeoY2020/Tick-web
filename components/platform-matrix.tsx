import { platformName, platforms, tierById } from '@/lib/data';
import type { Platform } from '@/lib/types';

const columns = ['Platform', 'Stack', 'Design language', 'Build output', 'AI'];

export function PlatformMatrix() {
  return (
    <>
      <div className="table-wrap matrix-desktop">
        <table>
          <caption className="sr-only">Platform support matrix for Tick</caption>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {platforms.map((platform) => (
              <tr key={platform.id}>
                <td>
                  <span className="platform-cell">
                    <span className="dot" style={{ background: `var(--${platform.id})` }} aria-hidden="true" />
                    {platform.name}
                  </span>
                </td>
                <td>
                  {platform.language} / {platform.framework}
                </td>
                <td>{platform.designLanguage}</td>
                <td>{platform.artifact}</td>
                <td>
                  <span className="badge">{tierById(platform.aiTier)?.label ?? platform.aiTier}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="matrix-mobile">
        {platforms.map((platform) => (
          <PlatformCard key={platform.id} platform={platform} />
        ))}
      </div>
    </>
  );
}

function PlatformCard({ platform }: { platform: Platform }) {
  return (
    <article className="card">
      <span className="platform-cell">
        <span className="dot" style={{ background: `var(--${platform.id})` }} aria-hidden="true" />
        {platform.name}
      </span>
      <p style={{ marginTop: 8 }}>
        {platform.language} / {platform.framework}
      </p>
      <dl className="mt-24" style={{ margin: 0, display: 'grid', gap: 6, fontSize: 13 }}>
        <div>
          <dt className="mono">Directory</dt>
          <dd style={{ margin: 0 }}>{platform.directory}</dd>
        </div>
        <div>
          <dt className="mono">Design</dt>
          <dd style={{ margin: 0 }}>{platform.designLanguage}</dd>
        </div>
        <div>
          <dt className="mono">Build output</dt>
          <dd style={{ margin: 0 }}>{platform.artifact}</dd>
        </div>
        <div>
          <dt className="mono">AI</dt>
          <dd style={{ margin: 0 }}>{tierById(platform.aiTier)?.label ?? platform.aiTier}</dd>
        </div>
      </dl>
    </article>
  );
}

export function PlatformLegend() {
  return (
    <div className="tag-row">
      {platforms.map((platform) => (
        <span className="badge" key={platform.id}>
          <span className="dot" style={{ background: `var(--${platform.id})` }} aria-hidden="true" />
          {platformName(platform.id)}
        </span>
      ))}
    </div>
  );
}
