import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface CountUpMetricProps {
  value: string;
  durationMs?: number;
}

/**
 * Parses leading "+12,000" or "+15 سنة" style metrics and smoothly counts up
 * when scrolled into view. Non-numeric labels render statically.
 */
export function CountUpMetric({ value, durationMs = 1500 }: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();

  const match = value.match(/^([+\-]?)([\d,]+)(.*)$/);
  const prefix = match?.[1] ?? '';
  const target = match ? Number(match[2].replace(/,/g, '')) : null;
  const suffix = match?.[3] ?? '';
  const useGrouping = match ? match[2].includes(',') : false;

  const [displayValue, setDisplayValue] = useState<string>(() => {
    if (target === null) return value;
    return `${prefix}0${suffix}`;
  });

  useEffect(() => {
    if (target === null) {
      setDisplayValue(value);
      return;
    }

    if (!isInView) return;

    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const format = (num: number) =>
      useGrouping ? num.toLocaleString('en-US') : String(num);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Smooth ease-out-quart curve so numbers decelerate naturally
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(eased * target);
      setDisplayValue(`${prefix}${format(current)}${suffix}`);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, prefersReducedMotion, target, prefix, suffix, useGrouping, value, durationMs]);

  return (
    <span ref={ref} className="tabular-nums inline-block">
      {displayValue}
    </span>
  );
}
