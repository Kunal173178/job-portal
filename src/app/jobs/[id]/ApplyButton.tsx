'use client';

import { useState } from 'react';

export default function ApplyButton() {
  const [applied, setApplied] = useState(false);

  return (
    <button
      id="apply-button"
      onClick={() => setApplied(true)}
      disabled={applied}
      className={`btn-primary shrink-0 ${applied ? '!bg-success/20 !text-success border !border-success/30' : ''}`}
    >
      <span>{applied ? '✓ Applied' : '🚀 Apply Now'}</span>
    </button>
  );
}
