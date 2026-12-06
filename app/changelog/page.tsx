import type { Metadata } from 'next';
import { ChangelogList } from '@/components/changelog-list';
import { changelogEntries } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Changelog',
  description: 'Tick changes in reverse chronological order, with platform tags, commit identifiers and dates.'
};

export default function ChangelogPage() {
  return (
    <div className="wrap" style={{ paddingTop: 56, paddingBottom: 84 }}>
      <header className="doc-header">
        <p className="eyebrow">History</p>
        <h1>Changelog</h1>
        <p>
          Every entry below maps to a real commit in the Tick repository. Entries are grouped by commit, receive
          platform tags from the work they touch, and classify each change as added, fixed or changed. The version
          field shows the identifier the repository actually used; recent commits appear as unreleased rather than
          being assigned a number they do not have.
        </p>
      </header>

      <div className="grid-2" style={{ marginBottom: 36 }}>
        <article className="card">
          <span className="card-index">HOW TO READ THIS</span>
          <h3>Dates and identifiers</h3>
          <p>
            The date is the commit date in the repository. The short identifier is the commit hash. When a release
            identifier exists in the history, it is shown; otherwise the entry is marked unreleased. No download
            link is fabricated for an entry that has no published release.
          </p>
        </article>
        <article className="card">
          <span className="card-index">CATEGORIES</span>
          <h3>Added, fixed, changed</h3>
          <p>
            Added covers new behaviour. Fixed covers corrections to existing behaviour. Changed covers refactors,
            build upgrades and other work that alters the implementation without adding a feature. Platform filters
            apply to every entry and can be combined with the category filter.
          </p>
        </article>
      </div>

      <ChangelogList entries={changelogEntries} />
    </div>
  );
}
