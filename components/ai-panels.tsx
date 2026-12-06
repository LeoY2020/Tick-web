import { aiCapabilities, aiPlatformRows, aiProviders, aiTiers, platformById } from '@/lib/data';

export function AiTierCards() {
  return (
    <div className="grid-3">
      {aiTiers.map((tier, index) => (
        <article className="card" key={tier.id}>
          <span className="card-index">{String(index + 1).padStart(2, '0')}</span>
          <h3>{tier.label}</h3>
          <p>{tier.summary}</p>
        </article>
      ))}
    </div>
  );
}

export function AiPlatformTable() {
  return (
    <div className="table-wrap">
      <table>
        <caption className="sr-only">AI integration tier by platform</caption>
        <thead>
          <tr>
            <th scope="col">Platform</th>
            <th scope="col">Tier</th>
            <th scope="col">Assistant</th>
            <th scope="col">Notes</th>
          </tr>
        </thead>
        <tbody>
          {aiPlatformRows.map((row) => (
            <tr key={row.platformId}>
              <td>
                <span className="platform-cell">
                  <span className="dot" style={{ background: `var(--${row.platformId})` }} aria-hidden="true" />
                  {platformById(row.platformId)?.name ?? row.platformId}
                </span>
              </td>
              <td>
                <span className="badge">{aiTiers.find((tier) => tier.id === row.tier)?.label ?? row.tier}</span>
              </td>
              <td>{row.assistant}</td>
              <td>
                {row.note}
                {row.apiKeyRequired ? <div className="mono muted">API key required</div> : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AiProviders() {
  return (
    <div>
      <div className="tag-row">
        {aiProviders.map((provider) => (
          <span className="badge" key={provider}>
            {provider}
          </span>
        ))}
      </div>
      <ul className="rule-list mt-24">
        {aiCapabilities.map((capability, index) => (
          <li key={capability}>
            <span className="mono">{String(index + 1).padStart(2, '0')}</span>
            <span>{capability}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
