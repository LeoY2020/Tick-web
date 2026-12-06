import type { ReactNode } from 'react';

export function SectionHeading({
  number,
  title,
  children
}: {
  number: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-head">
      <div className="section-num">{number}</div>
      <div>
        <h2 className="section-title">{title}</h2>
        {children ? <p className="section-note">{children}</p> : null}
      </div>
    </div>
  );
}
