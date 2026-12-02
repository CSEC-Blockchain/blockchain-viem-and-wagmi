import { useState, type ReactNode } from 'react';

export type TooltipSource =
  | 'wagmi'
  | 'viem'
  | '@tanstack/react-query'
  | 'Browser / Explorer';

const SOURCE_STYLES: Record<TooltipSource, string> = {
  wagmi: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
  viem: 'border-teal-400/40 bg-teal-400/15 text-teal-200',
  '@tanstack/react-query': 'border-amber-400/40 bg-amber-400/15 text-amber-200',
  'Browser / Explorer': 'border-slate-600 bg-slate-800 text-slate-300',
};

interface LogicTooltipProps {
  /** Which package(s) this feature imports from (e.g. `['wagmi', 'viem']`). */
  sources?: TooltipSource[];
  /** Import-style or hook label (e.g. `import { useBalance } from 'wagmi'`). */
  badge: string;
  /** Plain-English explanation of what happens under the hood. */
  explanation: string;
  /** Element that triggers the tooltip on hover or keyboard focus. */
  children: ReactNode;
  /** Horizontal alignment relative to the trigger element. */
  align?: 'left' | 'center' | 'right';
  /** Vertical placement relative to the trigger element. */
  position?: 'top' | 'bottom';
  /** Optional wrapper classes (e.g. `w-full` for full-width buttons). */
  className?: string;
}

/**
 * Classroom-friendly hover/focus tooltip that highlights whether each feature
 * comes `from 'wagmi'`, `from 'viem'`, or `from '@tanstack/react-query'`,
 * and explains what happens under the hood.
 */
export function LogicTooltip({
  sources,
  badge,
  explanation,
  children,
  align = 'center',
  position = 'top',
  className = 'inline-block',
}: LogicTooltipProps) {
  const [open, setOpen] = useState(false);

  const alignClasses =
    align === 'left'
      ? 'left-0'
      : align === 'right'
        ? 'right-0'
        : 'left-1/2 -translate-x-1/2';

  const positionClasses =
    position === 'bottom' ? 'top-full mt-2' : 'bottom-full mb-2';

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocusCapture={() => setOpen(true)}
      onBlurCapture={() => setOpen(false)}
    >
      {children}

      {open && (
        <div
          role="tooltip"
          className={`pointer-events-none absolute z-50 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-emerald-500/40 bg-slate-900/95 p-3 text-left shadow-xl shadow-emerald-950/70 backdrop-blur-md ${alignClasses} ${positionClasses}`}
        >
          {sources && sources.length > 0 && (
            <div className="mb-1.5 flex flex-wrap gap-1.5">
              {sources.map((src) => (
                <span
                  key={src}
                  className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${SOURCE_STYLES[src]}`}
                >
                  from &apos;{src}&apos;
                </span>
              ))}
            </div>
          )}

          <p className="font-mono text-[11px] font-semibold text-emerald-300">
            {badge}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            {explanation}
          </p>
        </div>
      )}
    </div>
  );
}
