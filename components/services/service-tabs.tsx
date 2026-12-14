'use client';
import { Children, useState, type ReactNode } from 'react';

export function ServiceTabs({ labels, children }: { labels: string[]; children: ReactNode }) {
  const [selected, select] = useState(0);
  return (
    <>
      <div className="switch" role="tablist" aria-label="Choisir une expertise">
        {labels.map((label, i) => (
          <button
            key={label}
            aria-label={label}
            role="tab"
            id={'choice-' + i}
            aria-selected={selected === i}
            aria-controls={'subject-' + i}
            tabIndex={selected === i ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(event) => {
              const next: Record<string, number> = {
                ArrowLeft: (i + labels.length - 1) % labels.length,
                ArrowRight: (i + 1) % labels.length,
                Home: 0,
                End: labels.length - 1,
              };
              if (!(event.key in next)) return;
              event.preventDefault();
              const index = next[event.key];
              select(index);
              document.getElementById('choice-' + index)?.focus();
            }}
          >
            {label === 'IA et automatisation' ? (
              <>
                IA<span> et automatisation</span>
              </>
            ) : (
              label
            )}
          </button>
        ))}
      </div>
      {Children.map(children, (panel, i) => (
        <div role="tabpanel" id={'subject-' + i} aria-labelledby={'choice-' + i} hidden={i !== selected}>
          {panel}
        </div>
      ))}
    </>
  );
}
