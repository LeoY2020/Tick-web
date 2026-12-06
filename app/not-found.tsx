import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="wrap" style={{ paddingTop: 96, paddingBottom: 120, maxWidth: 720 }}>
      <p className="eyebrow">404</p>
      <h1 className="display" style={{ fontSize: 'clamp(40px, 6vw, 72px)', margin: '10px 0 18px' }}>
        This page is not in the tree.
      </h1>
      <p className="lede">
        The address you opened does not match a page in the documentation. Return to the home page, or start with
        the install guide.
      </p>
      <div className="hero-actions">
        <Link className="btn btn-primary" href="/">
          Back to home
        </Link>
        <Link className="btn" href="/docs/install">
          Install guide
        </Link>
      </div>
    </div>
  );
}
