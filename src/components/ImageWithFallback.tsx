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
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EAF4F3] via-[#DCEFED] to-[#CFE9E7] dark:from-[#165A3C] dark:via-[#124B32] dark:to-[#134E34] text-[#168A8B] dark:text-[#72E8D2] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="h-7 w-7 opacity-80" strokeWidth={1.5} aria-hidden="true" />
        {fallbackTitle && (
          <span className="text-sm font-medium text-[#132629]/80 dark:text-[#F1FAF6]/80">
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
