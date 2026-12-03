import {useState} from 'react';
import {Camera} from 'lucide-react';

interface VenueImageProps {
  src?: string;
  alt: string;
  title: string;
  captionNote?: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}

export function VenueImage({
  src,
  alt,
  title,
  captionNote,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: VenueImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#F3ECE1] border border-[#E2D8C7] flex flex-col items-center justify-center p-8 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div
          className="absolute inset-4 border border-[#9F7E49]/25 pointer-events-none"
          aria-hidden="true"
        />
        <div className="w-11 h-11 flex items-center justify-center border border-[#9F7E49]/40 text-[#7A5E31] mb-4">
          <Camera className="w-5 h-5" strokeWidth={1.5} />
        </div>
        <p className="font-serif text-xl text-[#1B1A18] max-w-xs leading-snug mb-2">
          {title}
        </p>
        <p className="text-xs tracking-wide text-[#68635B] max-w-xs">
          {captionNote || 'Official venue photograph placeholder — ready for upload.'}
        </p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#2E2C28] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}
