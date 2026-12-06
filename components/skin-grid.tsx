import { skins, skinsNote } from '@/lib/data';

export function SkinGrid() {
  return (
    <div>
      <div className="skin-grid">
        {skins.map((skin) => (
          <article className="skin-card" key={skin.id}>
            <div
              className={`skin-swatch ${skin.translucent ? 'translucent' : ''}`}
              style={{ background: skin.hex, opacity: skin.translucent ? 0.82 : 1 }}
              aria-hidden="true"
            />
            <div>
              <div className="skin-name">{skin.name}</div>
              <div className="skin-id">
                {skin.id} · {skin.hex}
              </div>
            </div>
            <p className="skin-note">{skin.note}</p>
            {skin.translucent ? <span className="badge">Translucent material</span> : null}
          </article>
        ))}
      </div>
      <p className="mono muted mt-24">{skinsNote}</p>
    </div>
  );
}
