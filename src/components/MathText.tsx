import { Fragment } from 'react';

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Formats caret exponents like x^2, m/s^2, 10^-3, and (a)^2 into crisp typographic superscripts
 * while preserving whitespace and line breaks cleanly.
 */
export function MathText({ text, className = '' }: MathTextProps) {
  const lines = text.split('\n');

  return (
    <span className={className}>
      {lines.map((line, lineIdx) => {
        const parts = line.split(/(\^\([^)]+\)|\^-?\d+)/g);
        return (
          <Fragment key={`l_${lineIdx}`}>
            {parts.map((part, i) => {
              if (part.startsWith('^(') && part.endsWith(')')) {
                return (
                  <sup key={i} className="text-[0.72em] leading-none font-medium">
                    {part.slice(2, -1)}
                  </sup>
                );
              }
              if (part.startsWith('^') && part.length > 1) {
                return (
                  <sup key={i} className="text-[0.72em] leading-none font-medium">
                    {part.slice(1)}
                  </sup>
                );
              }
              return <Fragment key={i}>{part}</Fragment>;
            })}
            {lineIdx < lines.length - 1 && <br />}
          </Fragment>
        );
      })}
    </span>
  );
}
