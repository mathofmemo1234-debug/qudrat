import React, { useLayoutEffect, useRef } from 'react';

interface AutoFitLineProps {
  children: React.ReactNode;
  minScale?: number;
  className?: string;
  align?: 'right' | 'center';
}

/**
 * Keeps choices, comparison values, and math expressions strictly on one horizontal line
 * inside their container by scaling down font size cleanly when space is tight.
 */
export const AutoFitLine: React.FC<AutoFitLineProps> = ({
  children,
  minScale = 0.56,
  className = '',
  align = 'right',
}) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const recalc = () => {
      inner.style.fontSize = '100%';
      const available = outer.clientWidth;
      const natural = inner.scrollWidth;
      if (available > 0 && natural > available) {
        const ratio = Math.max(minScale, (available - 2) / natural);
        inner.style.fontSize = `${(ratio * 100).toFixed(1)}%`;
      }
    };

    recalc();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(recalc);
      ro.observe(outer);
    }

    let mounted = true;
    document.fonts?.ready?.then(() => {
      if (mounted) recalc();
    });

    return () => {
      mounted = false;
      ro?.disconnect();
    };
  }, [children, minScale]);

  return (
    <div
      ref={outerRef}
      className={`w-full min-w-0 overflow-hidden ${align === 'center' ? 'text-center' : 'text-right'} ${className}`}
    >
      <span ref={innerRef} className="inline-block whitespace-nowrap align-middle leading-normal">
        {children}
      </span>
    </div>
  );
};
