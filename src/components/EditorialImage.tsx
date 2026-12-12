import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
  caption?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
  caption,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="w-full">
      <div
        className={`relative overflow-hidden bg-[#231F24] dark:bg-[#19171B] ${aspectClass}`}
      >
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out ${className}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#2B1218] via-[#1C191C] to-[#121013] text-[#E7E2DA]">
            <BookOpen className="w-7 h-7 mb-3 text-[#C83E4D]" aria-hidden="true" />
            <p className="font-serif text-sm italic max-w-xs text-[#D6D0C6]">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs font-serif italic text-[#57534E] dark:text-[#A8A29E]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
