import React, { useLayoutEffect, useRef } from 'react';
import { toArabicDigits } from '../../utils/arabicNumbers';
import { MathNode, parseMathExpression } from './mathParser';

interface ArabicMathProps {
  expr: string;
  className?: string;
}

function hasTallNode(nodes: MathNode[]): boolean {
  return nodes.some((n) => {
    if (n.type === 'frac' || n.type === 'sqrt') return true;
    if (n.type === 'pow' || n.type === 'sub') return hasTallNode(n.base);
    if (n.type === 'paren' || n.type === 'bar' || n.type === 'deg') return hasTallNode(n.content);
    return false;
  });
}

function renderNodes(nodes: MathNode[], keyPrefix = 'm'): React.ReactNode[] {
  return nodes.map((node, idx) => {
    const key = `${keyPrefix}-${idx}`;
    switch (node.type) {
      case 'num':
        return (
          <span key={key} className="amath-num">
            {toArabicDigits(node.value)}
          </span>
        );

      case 'var':
        return (
          <span key={key} className="amath-var">
            {toArabicDigits(node.value)}
          </span>
        );

      case 'op':
        return (
          <span key={key} className="amath-op">
            {node.value}
          </span>
        );

      case 'frac':
        return (
          <span key={key} className="amath-frac">
            <span className="amath-frac-num">{renderNodes(node.num, `${key}-n`)}</span>
            <span className="amath-frac-bar" aria-hidden="true" />
            <span className="amath-frac-den">{renderNodes(node.den, `${key}-d`)}</span>
          </span>
        );

      case 'sqrt':
        return (
          <span key={key} className="amath-sqrt" dir="rtl">
            {/* Hook strictly on the RIGHT side in RTL */}
            <span className="amath-sqrt-hook-wrap" aria-hidden="true">
              {node.index && (
                <span className="amath-sqrt-index">{renderNodes(node.index, `${key}-idx`)}</span>
              )}
              <svg
                className="amath-sqrt-hook"
                viewBox="0 0 18 32"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  d="M 17.2 17 L 14 15.2 L 9.2 30.2 L 0.2 1.2"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
            {/* Radicand on the LEFT side in RTL, overbar extending left */}
            <span className="amath-radicand">{renderNodes(node.content, `${key}-c`)}</span>
          </span>
        );

      case 'pow':
        return (
          <span key={key} className="amath-pow" dir="rtl">
            {/* Base on RIGHT */}
            <span className="amath-pow-base">{renderNodes(node.base, `${key}-b`)}</span>
            {/* Exponent strictly on TOP-LEFT */}
            <sup className="amath-exp">{renderNodes(node.exp, `${key}-e`)}</sup>
          </span>
        );

      case 'sub':
        return (
          <span key={key} className="amath-sub" dir="rtl">
            <span className="amath-sub-base">{renderNodes(node.base, `${key}-sb`)}</span>
            <sub className="amath-sub-index">{renderNodes(node.index, `${key}-si`)}</sub>
          </span>
        );

      case 'paren': {
        const tall = hasTallNode(node.content);
        if (!tall) {
          return (
            <span key={key} className="amath-paren-wrap" dir="rtl">
              <span className="amath-op" dir="ltr" style={{ paddingInline: '0.04em', unicodeBidi: 'isolate' }}>
                )
              </span>
              <span className="amath-paren-inner">{renderNodes(node.content, `${key}-p`)}</span>
              <span className="amath-op" dir="ltr" style={{ paddingInline: '0.04em', unicodeBidi: 'isolate' }}>
                (
              </span>
            </span>
          );
        }
        return (
          <span key={key} className="amath-paren-wrap" dir="rtl">
            {/* Opening parenthesis on the RIGHT in RTL */}
            <span className="amath-paren-glyph" aria-hidden="true">
              <svg viewBox="0 0 12 40" preserveAspectRatio="none" className="w-full h-full">
                <path
                  d="M 2 2 C 9.5 10, 9.5 30, 2 38"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
            <span className="amath-paren-inner">{renderNodes(node.content, `${key}-p`)}</span>
            {/* Closing parenthesis on the LEFT in RTL */}
            <span className="amath-paren-glyph" aria-hidden="true">
              <svg viewBox="0 0 12 40" preserveAspectRatio="none" className="w-full h-full">
                <path
                  d="M 10 2 C 2.5 10, 2.5 30, 10 38"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
          </span>
        );
      }

      case 'bar':
        return (
          <span key={key} className="amath-bar">
            {renderNodes(node.content, `${key}-bar`)}
          </span>
        );

      case 'deg':
        return (
          <span key={key} className="amath-pow" dir="rtl">
            <span className="amath-pow-base">{renderNodes(node.content, `${key}-deg`)}</span>
            <sup className="amath-exp">°</sup>
          </span>
        );
    }
  });
}

export const ArabicMath: React.FC<ArabicMathProps> = ({ expr, className = '' }) => {
  const spanRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;
    const el = spanRef.current;
    if (!el) return;

    const recalc = () => {
      el.style.fontSize = '';
      const parent = el.parentElement;
      if (!parent) return;
      const available = parent.clientWidth;
      const natural = el.scrollWidth;
      if (available > 0 && natural > available) {
        const ratio = Math.max(0.62, (available - 4) / natural);
        el.style.fontSize = `${(1.06 * ratio).toFixed(3)}em`;
      }
    };

    recalc();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && el.parentElement) {
      ro = new ResizeObserver(recalc);
      ro.observe(el.parentElement);
    }

    return () => {
      ro?.disconnect();
    };
  }, [expr]);

  try {
    const ast = parseMathExpression(expr);
    return (
      <span ref={spanRef} className={`amath-root ${className}`} dir="rtl">
        {renderNodes(ast)}
      </span>
    );
  } catch {
    return (
      <span ref={spanRef} className={`amath-root text-rose-400 ${className}`} dir="rtl">
        {toArabicDigits(expr)}
      </span>
    );
  }
};
