import React from 'react';

/** Editorial section opener: dotted number, label, oversized title. */
const SectionHead = ({ number, label, title, children }) => (
  <header className="section-head">
    <div className="section-label rise">
      <span className="section-number" aria-hidden="true">
        {number}
      </span>
      {label}
    </div>
    <h2 className="section-title reveal-lines">{title}</h2>
    {children && <p className="section-sub rise">{children}</p>}
  </header>
);

export default SectionHead;
