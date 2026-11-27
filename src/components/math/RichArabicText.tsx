import React from 'react';
import { toArabicDigits } from '../../utils/arabicNumbers';
import { ArabicMath } from './ArabicMath';

interface RichArabicTextProps {
  text: string;
  className?: string;
}

/**
 * Renders Arabic prose with embedded [[...]] Arabic RTL Math expressions
 * and ensures all digits in prose render in Eastern Arabic-Indic numerals (٠-٩).
 */
export const RichArabicText: React.FC<RichArabicTextProps> = ({ text, className = '' }) => {
  const parts = text.split(/(\[\[[\s\S]*?\]\])/g);

  return (
    <span className={className} dir="rtl">
      {parts.map((part, i) => {
        if (part.startsWith('[[') && part.endsWith(']]')) {
          const expr = part.slice(2, -2);
          return <ArabicMath key={i} expr={expr} className="mx-0.5" />;
        }
        return <React.Fragment key={i}>{toArabicDigits(part)}</React.Fragment>;
      })}
    </span>
  );
};
