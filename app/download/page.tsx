import type { Metadata } from 'next';
import Link from 'next/link';
import { platforms, site } from '@/lib/data';
import { SectionHeading } from '@/components/section-heading';

export const metadata: Metadata = {
  title: 'Download and build artifacts',
  description: 'The artifact produced by each Tick platform workflow and how to retrieve it from GitHub Actions.'
};

export default function DownloadPage() {
  return (
    <div className="wrap" style={{ paddingTop: 56, paddingBottom: 84 }}>
      <header className="doc-header">
        <p className="eyebrow">Releases & artifacts</p>
        <h1>Download</h1>
        <p>
          Tick does not publish a separate download portal and this site does not mirror binaries. Each native
          client is built by its own GitHub Actions workflow, and the run artifact is the build output you can
          install or inspect. HarmonyOS is the exception: its closed toolchain means the HAP is built locally in
          DevEco Studio 5.
        </p>
      </header>

      <div className="callout">
        <strong>Free and open source under the MIT license.</strong> There is no account and no hosted service.
        The repository, license and code of conduct are linked in the footer of every page.
      </div>

      <div className="artifact-list mt-32">
        {platforms.map((platform) => (
          <div className="artifact-row" key={platform.id}>
            <div>
              <div className="artifact-platform">
                <span className="platform-cell">
                  <span className="dot" style={{ background: `var(--${platform.id})` }} aria-hidden="true" />
                  {platform.name}
                </span>
              </div>
              <div className="artifact-file">{platform.directory}</div>
            </div>
            <div>
              <strong>{platform.artifact}</strong>
              <p>
                {platform.id === 'harmonyos'
                  ? 'The HAP is produced in DevEco Studio 5 on a machine with the HarmonyOS SDK. Public CI cannot compile this target.'
                  : `Built by ${platform.ciWorkflow} on ${platform.ciRunner}.`}
              </p>
            </div>
            <div className="artifact-file">
              {platform.id === 'harmonyos' ? 'Local build only' : 'GitHub Actions artifact'}
            </div>
          </div>
        ))}
      </div>

      <section className="section" style={{ paddingBottom: 0 }}>
        <SectionHeading number="01" title="How to retrieve a build">
          A workflow run is triggered by a push to the main branch or by a pull request. Open the repository&apos;s
          Actions tab, select the workflow for your platform, open the latest successful run and download the
          artifact attached to it. Artifacts expire according to the repository&apos;s retention settings, so
          download the run you need instead of relying on an old link.
        </SectionHeading>
        <ol className="rule-list" style={{ listStyle: 'none', padding: 0 }}>
          <li>
            <span className="mono">01</span>
            <span>
              Open the{' '}
              <a href={`${site.repoUrl}/actions`} target="_blank" rel="noreferrer">
                Actions page
              </a>{' '}
              for the repository.
            </span>
          </li>
          <li>
            <span className="mono">02</span>
            <span>Select the workflow that matches the platform directory you need.</span>
          </li>
          <li>
            <span className="mono">03</span>
            <span>Open the most recent successful run and download its uploaded artifact.</span>
          </li>
          <li>
            <span className="mono">04</span>
            <span>
              Unpack the artifact and follow the platform-specific installation notes in the{' '}
              <Link href="/docs/install" style={{ textDecoration: 'underline' }}>
                install guide
              </Link>
              .
            </span>
          </li>
        </ol>
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <SectionHeading number="02" title="What each artifact means">
          The iOS and macOS artifacts are unsigned. CI has no access to a signing certificate, so an unsigned
          `.ipa` cannot be installed on a stock device without your own signing step, and the macOS app must be
          allowed through Gatekeeper on first launch. The macOS workflow also packages a DMG with an
          `Applications` symlink.
        </SectionHeading>
        <p>
          The Android artifact is a debug APK, intended for testing and sideloading rather than a store release.
          The Windows artifact is a Release build produced with .NET 8 and WinUI 3 on a Windows runner. The Linux
          artifact is a Qt 6 executable built with CMake; its runtime Qt libraries must be available on the target
          distribution. The HarmonyOS output is a HAP built in DevEco Studio, not a CI artifact.
        </p>
        <p className="muted">
          No release page or binary URL is invented on this site. If the workflow has not produced an artifact for a
          platform, the artifact does not exist yet; the run history is the source of truth.
        </p>
      </section>
    </div>
  );
}
