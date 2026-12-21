import { useState } from 'react';
import { PawPrint } from 'lucide-react';
import type { PetRecord } from '../content/pets';

interface PetMediaProps {
  pet: PetRecord;
  lazy?: boolean;
  className?: string;
}

export function PetMedia({
  pet,
  lazy = true,
  className = 'w-full h-full object-cover',
}: PetMediaProps) {
  const [errored, setErrored] = useState(false);
  const src = pet.images[0];

  if (src && !errored) {
    return (
      <img
        src={src}
        alt={pet.imageAlt}
        width={640}
        height={480}
        loading={lazy ? 'lazy' : 'eager'}
        decoding={lazy ? 'async' : 'sync'}
        referrerPolicy="no-referrer"
        onError={() => setErrored(true)}
        className={className}
      />
    );
  }

  if (pet.illustrationVariant === 'guinea-pig') {
    return (
      <div
        role="img"
        aria-label={pet.imageAlt}
        className="w-full h-full bg-[#DDF7E5] flex flex-col items-center justify-center p-6 text-[#14231B]"
      >
        <svg
          viewBox="0 0 180 120"
          className="w-36 h-24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <ellipse cx="90" cy="70" rx="46" ry="26" fill="#FFFFFF" stroke="#0B6B3A" strokeWidth="3" />
          <ellipse cx="66" cy="70" rx="18" ry="22" fill="#0DC062" fillOpacity="0.28" />
          <circle cx="122" cy="60" r="3.5" fill="#14231B" />
          <circle cx="110" cy="48" r="7" fill="#FFFFFF" stroke="#0B6B3A" strokeWidth="3" />
          <circle cx="136" cy="72" r="3" fill="#0B6B3A" />
          <path d="M58 95h10M110 95h10" stroke="#0B6B3A" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <span className="mt-2 text-sm font-semibold text-[#0B6B3A]">Generic illustration</span>
      </div>
    );
  }

  if (pet.illustrationVariant === 'parakeet') {
    return (
      <div
        role="img"
        aria-label={pet.imageAlt}
        className="w-full h-full bg-[#E8EDFC] flex flex-col items-center justify-center p-6 text-[#14231B]"
      >
        <svg
          viewBox="0 0 180 120"
          className="w-36 h-24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M35 88h110" stroke="#0B6B3A" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M84 88c0-28 10-48 24-48 11 0 18 10 18 22 0 17-12 26-26 26H84Z"
            fill="#FFFFFF"
            stroke="#3F5BE0"
            strokeWidth="3"
          />
          <path d="M84 74L54 96" stroke="#0DC062" strokeWidth="6" strokeLinecap="round" />
          <path d="M126 52l9 4-9 5" fill="#0DC062" stroke="#0B6B3A" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="116" cy="52" r="3" fill="#14231B" />
        </svg>
        <span className="mt-2 text-sm font-semibold text-[#14231B]">Generic illustration</span>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={pet.imageAlt}
      className="w-full h-full bg-[#DDF7E5] flex flex-col items-center justify-center p-6 text-[#0B6B3A]"
    >
      <PawPrint className="w-10 h-10" aria-hidden="true" />
      <span className="mt-2 font-display text-lg text-[#14231B]">{pet.name}</span>
    </div>
  );
}
