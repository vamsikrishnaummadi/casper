import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import type { PetRecord } from '../content/pets';
import { PetMedia } from './PetMedia';

interface PetCardProps {
  pet: PetRecord;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  lazy?: boolean;
}

export function PetCard({ pet, isFavorite, onToggleFavorite, lazy = true }: PetCardProps) {
  return (
    <article className="bg-[#FFFFFF] rounded-2xl border border-[#D4DFD8] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative aspect-[4/3] bg-[#DDF7E5] overflow-hidden">
        <Link
          to={`/adopt/${pet.id}`}
          aria-label={`View sample profile for ${pet.name}`}
          className="block w-full h-full"
        >
          <PetMedia
            pet={pet}
            lazy={lazy}
            className="w-full h-full object-cover object-center"
          />
        </Link>

        <button
          type="button"
          onClick={() => onToggleFavorite(pet.id)}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite
              ? `Remove ${pet.name} from favourites`
              : `Save ${pet.name} to favourites`
          }
          className={`absolute top-3 right-3 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            isFavorite
              ? 'bg-[#0B6B3A] text-[#FFFFFF]'
              : 'bg-[#FFFFFF] text-[#14231B] border border-[#D4DFD8] hover:bg-[#DDF7E5]'
          }`}
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-baseline justify-between gap-2 text-sm text-[#3B4C43]">
          <span>{pet.speciesLabel}</span>
          <span className="font-semibold text-[#14231B]">Sample</span>
        </div>

        <h3 className="mt-1 font-display text-2xl text-[#14231B]">
          <Link to={`/adopt/${pet.id}`} className="hover:text-[#0B6B3A] transition-colors">
            {pet.name}
          </Link>
        </h3>

        <p className="mt-0.5 text-base font-semibold text-[#3B4C43]">{pet.breed}</p>

        <p className="mt-2 text-sm text-[#3B4C43] tabular-nums">
          {pet.ageText} · {pet.sexLabel} · {pet.sizeLabel}
        </p>

        <div className="mt-auto pt-4 border-t border-[#E6EFE9] flex items-center justify-between gap-3">
          <span className="text-base font-bold text-[#14231B] tabular-nums">{pet.feeText}</span>
          <Link
            to={`/adopt/${pet.id}`}
            className="inline-flex items-center min-h-[44px] px-3 text-sm font-bold text-[#0B6B3A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Meet {pet.name}
          </Link>
        </div>
      </div>
    </article>
  );
}
