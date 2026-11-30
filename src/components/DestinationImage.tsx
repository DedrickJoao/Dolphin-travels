import {Plane} from 'lucide-react';
import {useState} from 'react';

interface DestinationImageProps {
  src?: string;
  alt: string;
  label: string;
  code?: string;
  accentColor?: string;
  className?: string;
  priority?: boolean;
}

export default function DestinationImage({
  src,
  alt,
  label,
  code,
  accentColor = '#14A8FF',
  className = 'w-full h-56 object-cover',
  priority = false,
}: DestinationImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative overflow-hidden flex flex-col justify-between p-5 text-white ${className}`}
        style={{
          background: `linear-gradient(135deg, #0B1B2B 0%, ${accentColor === '#428386' ? '#254C4F' : '#0E4B78'} 100%)`,
        }}
        role="img"
        aria-label={alt}
      >
        <svg
          className="absolute right-0 bottom-0 opacity-15 pointer-events-none"
          width="180"
          height="130"
          viewBox="0 0 180 130"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 105C48 45 104 26 168 38"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
          <circle cx="168" cy="38" r="5" fill="#14A8FF" />
          <circle cx="12" cy="105" r="4" fill="#FFFFFF" />
        </svg>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-white/80">Dolphin Viagens</span>
          <Plane className="w-4 h-4 text-[#14A8FF]" />
        </div>
        <div>
          {code && (
            <div
              className="text-2xl font-bold tracking-tight text-white tabular-nums"
              style={{fontFamily: 'Poppins, sans-serif'}}
            >
              {code}
            </div>
          )}
          <div className="text-sm font-semibold text-white/95">{label}</div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
