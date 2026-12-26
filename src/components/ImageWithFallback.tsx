import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ImageWithFallback({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EAF4F3] via-[#DCEFED] to-[#CFE9E7] dark:from-[#0F2023] dark:via-[#143235] dark:to-[#0C1D20] text-[#168A8B] dark:text-[#2FB3B5] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="h-7 w-7 opacity-80" strokeWidth={1.5} aria-hidden="true" />
        {fallbackTitle && (
          <span className="text-sm font-medium text-[#132629]/80 dark:text-[#EAF4F3]/80">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
