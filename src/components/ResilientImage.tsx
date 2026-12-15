import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-video',
  fallbackTitle = 'EcoCycle Visual',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClassName} ${className} flex flex-col items-center justify-center bg-gradient-to-br from-[#ECFDF5] via-[#E2ECE5] to-[#D1FAE5] text-[#0B2B1E] p-6 text-center`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl bg-[#15803D]/10 flex items-center justify-center mb-3">
          <Leaf className="w-6 h-6 text-[#15803D]" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-[#0B2B1E]">{fallbackTitle}</p>
        <p className="text-xs text-[#133A29]/70 mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
