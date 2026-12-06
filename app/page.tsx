import Image from 'next/image';
import Link from 'next/link';
import { AiTierCards } from '@/components/ai-panels';
import { LatestChangelog } from '@/components/latest-changelog';
import { PlatformDiagram } from '@/components/platform-diagram';
import { PlatformMatrix } from '@/components/platform-matrix';
import { SectionHeading } from '@/components/section-heading';
import { site } from '@/lib/data';

const capabilities = [
  {
    title: 'Goals hold the context',
    body: 'Every piece of work belongs to a goal with a name, colour, icon, start date, end date and countdown.'
  },
  {
    title: 'An unlimited task tree',
    body: 'Tasks can contain tasks, with no fixed depth and no separate project layer that forces a flat plan.'
  },
  {
    title: 'Single and progress tasks',
    body: 'A task is either one unit of work or an aggregate whose percentage is derived from its descendants.'
  },
  {
    title: 'Four visible states',
    body: 'Unfinished, completed, semi-completed and deleted are part of the model, not cosmetic badges.'
  },
  {
    title: 'Recursive progress',
    body: 'Progress counts all tasks or leaf tasks only, and a parent can be taken over by its children.'
  },
  {
    title: 'Local-first data',
    body: 'SwiftData, Room, SQLite and native storage keep your goals on your devices, with iCloud on Apple platforms.'
  }
];

const docEntries = [
  {
    href: '/docs/install',
    label: 'Install & build',
    body: 'Toolchains, commands and the Windows and HarmonyOS exceptions.'
  },
  {
    href: '/docs/platforms',
    label: 'Platform guide',
    body: 'Project structure, dependencies and build output for all six directories.'
  },
  {
    href: '/docs/architecture',
    label: 'Architecture',
    body: 'Goals, the task tree, four states and the recursive progress engine.'
  },
  {
    href: '/docs/android-skins',
    label: 'Android skins',
    body: 'Eight compile-time themes over one Kotlin codebase.'
  },
  {
    href: '/docs/ai',
    label: 'AI integration',
    body: 'Embedded, optional and self-configured assistants across platforms.'
  },
  {
    href: '/docs/data',
    label: 'Data & backup',
    body: 'Where data lives and what backup does — and does not — cover.'
  }
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Open source · MIT licensed</p>
            <h1 className="display hero-title">
              One app.
              <br />
              Six native implementations.
            </h1>
            <p className="lede">
              Tick is a todo app built around goals and an unlimited tree of tasks. Instead of wrapping one
              cross-platform shell around every system, it is implemented six times in each platform&apos;s own
              language and design language: one product model, six native interfaces.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/docs/install">
                Read the install guide
              </Link>
              <Link className="btn" href="/docs/platforms">
                Explore the platform matrix
              </Link>
            </div>
            <dl className="hero-facts">
              <div>
                <dt>Native targets</dt>
                <dd>6</dd>
              </div>
              <div>
                <dt>Repository commits</dt>
                <dd>105</dd>
              </div>
              <div>
                <dt>License</dt>
                <dd>MIT</dd>
              </div>
            </dl>
          </div>

          <div className="hero-art">
            <Image src="/tick.png" alt="Tick app icon" width={88} height={88} className="app-icon" priority />
            <PlatformDiagram />
            <p className="mono muted" style={{ margin: 0, textAlign: 'center' }}>
              Goals and tasks are shared ideas. The interfaces are not.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="platforms">
        <div className="wrap">
          <SectionHeading number="01" title="Six platforms, one product model">
            Each directory is a complete native application with its own build system and design language. The
            task model is shared; the widgets, navigation and motion are not.
          </SectionHeading>
          <PlatformMatrix />
          <p className="muted mt-24">
            Build outputs listed here come from each platform&apos;s GitHub Actions workflow, except HarmonyOS,
            which requires DevEco Studio on a local machine. The full engineering detail is in the{' '}
            <Link href="/docs/platforms" style={{ textDecoration: 'underline' }}>
              platform guide
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="section" id="capabilities">
        <div className="wrap">
          <SectionHeading number="02" title="What the product model contains">
            Tick is deliberately small at the core. Every client implements the same six ideas, which is what
            keeps six native codebases aligned without a shared UI framework.
          </SectionHeading>
          <div className="grid-3">
            {capabilities.map((capability, index) => (
              <article className="card" key={capability.title}>
                <span className="card-index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{capability.title}</h3>
                <p>{capability.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="documentation">
        <div className="wrap">
          <SectionHeading number="03" title="Documentation">
            Start with the build that matches your machine. The architecture pages explain the model that every
            client follows, so behaviour is predictable even when the interface is not identical.
          </SectionHeading>
          <div className="grid-3">
            {docEntries.map((entry) => (
              <Link className="card" href={entry.href} key={entry.href}>
                <span className="card-index">DOC</span>
                <h3>{entry.label}</h3>
                <p>{entry.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="ai">
        <div className="wrap">
          <SectionHeading number="04" title="AI where the platform allows it">
            AI is an assistant, not a second product. Apple platforms embed Apple Intelligence through
            FoundationModels; Windows and HarmonyOS expose optional native entry points; Android and Linux let
            you connect your own provider.
          </SectionHeading>
          <AiTierCards />
          <p className="muted mt-24">
            Self-configured clients speak the OpenAI-compatible protocol, so any compatible endpoint can be used.
            Requests go directly from the client to the endpoint you choose. Read the{' '}
            <Link href="/docs/ai" style={{ textDecoration: 'underline' }}>
              AI integration guide
            </Link>{' '}
            for the full platform table and provider list.
          </p>
        </div>
      </section>

      <section className="section" id="changes">
        <div className="wrap">
          <SectionHeading number="05" title="Latest changes">
            Changelog entries are tied to real commits. Where the repository has no release tag, an entry is
            marked as unreleased and shows the commit and date rather than an invented version.
          </SectionHeading>
          <LatestChangelog limit={3} />
          <div className="callout mt-32">
            <strong>Free and open source under the MIT license.</strong> There is no account system and no hosted
            data store. The source, the license and the code of conduct are linked in the footer of every page.
          </div>
          <p className="muted">
            Source repository: <a href={site.repoUrl}>{site.repoLabel}</a>. Build artifacts are published by each
            platform&apos;s workflow; see the <Link href="/download">download page</Link> for the artifact types.
          </p>
        </div>
      </section>
    </>
  );
}
