import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Heart, Phone, Share2 } from 'lucide-react';
import type { PetRecord } from '../content/pets';
import { SITE } from '../content/site';
import { getPet, getPets } from '../services/pets';
import { useFavorites } from '../hooks/useFavorites';
import { usePageMeta } from '../hooks/usePageMeta';
import { PetMedia } from '../components/PetMedia';
import { PetCard } from '../components/PetCard';

export function PetProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [pet, setPet] = useState<PetRecord | null>(null);
  const [similar, setSimilar] = useState<PetRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [shareNote, setShareNote] = useState('');
  const { isFavorite, toggleFavorite } = useFavorites();

  usePageMeta({
    title: pet
      ? `${pet.name} (${pet.breed}) — Sample Profile | Casper Humane Society`
      : 'Sample Pet Profile | Casper Humane Society',
    description: pet
      ? `Sample listing for ${pet.name}, a ${pet.ageText} ${pet.breed} at Casper Humane Society (unofficial redesign concept).`
      : 'Sample pet profile for the Casper Humane Society unofficial redesign concept.',
  });

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);
    setShareNote('');
    Promise.all([getPet(id ?? ''), getPets()])
      .then(([found, all]) => {
        if (!active) return;
        setPet(found);
        if (found) {
          setSimilar(
            all
              .filter((item) => item.id !== found.id && item.species === found.species)
              .slice(0, 3)
          );
        }
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError(true);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
        setShareNote('Link copied.');
      } else {
        setShareNote('Copy the address from your browser bar to share.');
      }
    } catch {
      setShareNote('Copy the address from your browser bar to share.');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14" role="status">
        <p className="font-semibold text-[#3B4C43]">Loading sample profile…</p>
      </div>
    );
  }

  if (error || !pet) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="font-display text-3xl text-[#14231B]">Sample pet not found</h1>
        <p className="mt-3 text-[#3B4C43]">
          This listing may not exist in the sample set. Browse all sample animals or call{' '}
          <a href={SITE.phoneHref} className="font-bold text-[#0B6B3A] underline tabular-nums">
            {SITE.phoneDisplay}
          </a>
          .
        </p>
        <Link
          to="/adopt"
          className="mt-6 inline-flex items-center justify-center min-h-[48px] px-6 rounded-full bg-[#0B6B3A] text-[#FFFFFF] font-bold"
        >
          Back to Adopt
        </Link>
      </div>
    );
  }

  const saved = isFavorite(pet.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <Link
        to="/adopt"
        className="inline-flex items-center gap-1.5 min-h-[44px] font-bold text-[#0B6B3A] hover:underline underline-offset-4"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>Back to all animals</span>
      </Link>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-3xl overflow-hidden border border-[#D4DFD8] bg-[#DDF7E5] aspect-[4/3]">
            <PetMedia
              pet={pet}
              lazy={false}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <p className="p-4 rounded-xl bg-[#DDF7E5] text-sm text-[#14231B]">
            <strong>Sample listing:</strong> {pet.sampleNotice}
          </p>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-sm font-bold text-[#0B6B3A]">
              {pet.speciesLabel} · Sample
            </p>
            <h1 className="mt-1 font-display text-4xl sm:text-5xl text-[#14231B]">{pet.name}</h1>
            <p className="mt-1 text-xl font-semibold text-[#3B4C43]">{pet.breed}</p>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-5 border-y border-[#D4DFD8] text-sm">
            <div>
              <dt className="text-[#3B4C43]">Age</dt>
              <dd className="font-bold text-[#14231B] text-base tabular-nums">{pet.ageText}</dd>
            </div>
            <div>
              <dt className="text-[#3B4C43]">Sex</dt>
              <dd className="font-bold text-[#14231B] text-base">{pet.sexLabel}</dd>
            </div>
            <div>
              <dt className="text-[#3B4C43]">Size</dt>
              <dd className="font-bold text-[#14231B] text-base">{pet.sizeLabel}</dd>
            </div>
          </dl>

          <div>
            <h2 className="font-display text-2xl text-[#14231B]">Personality</h2>
            <p className="mt-2 text-[#3B4C43]">{pet.personality}</p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-[#14231B]">Home needs</h2>
            <dl className="mt-2 grid grid-cols-3 gap-3">
              {[
                { label: 'Kids', value: pet.homeNeeds.kids },
                { label: 'Cats', value: pet.homeNeeds.cats },
                { label: 'Dogs', value: pet.homeNeeds.dogs },
              ].map((need) => (
                <div
                  key={need.label}
                  className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#D4DFD8] text-sm"
                >
                  <dt className="text-[#3B4C43]">{need.label}</dt>
                  <dd className="font-bold text-[#14231B] mt-0.5">{need.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8] space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl text-[#14231B]">Adoption fee</h2>
              <span className="font-display text-2xl text-[#0B6B3A] tabular-nums">
                {pet.feeText}
              </span>
            </div>
            <p className="text-sm font-semibold text-[#14231B]">What it includes:</p>
            <ul className="space-y-1.5 text-sm text-[#3B4C43]">
              {pet.includes.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#0B6B3A] shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {pet.depositNote && (
              <p className="text-sm text-[#3B4C43] pt-2 border-t border-[#E6EFE9]">
                {pet.depositNote}
              </p>
            )}
          </div>

          {/* Primary action is Plan a visit — NEVER Apply online */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/adoption-process#checklist"
              className="inline-flex items-center justify-center min-h-[50px] px-7 rounded-full bg-[#0B6B3A] hover:bg-[#08502B] text-[#FFFFFF] font-bold transition-colors"
            >
              Plan a visit
            </Link>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 rounded-full bg-[#FFFFFF] border-2 border-[#0B6B3A] text-[#0B6B3A] font-bold hover:bg-[#DDF7E5]"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call</span>
            </a>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 rounded-full bg-[#FFFFFF] border border-[#B8C7BD] text-[#14231B] font-bold hover:border-[#0B6B3A] cursor-pointer"
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
              <span>Share</span>
            </button>
            <button
              type="button"
              aria-pressed={saved}
              onClick={() => toggleFavorite(pet.id)}
              className={`inline-flex items-center justify-center gap-2 min-h-[50px] px-5 rounded-full border font-bold cursor-pointer ${
                saved
                  ? 'bg-[#0B6B3A] text-[#FFFFFF] border-[#0B6B3A]'
                  : 'bg-[#FFFFFF] text-[#14231B] border-[#B8C7BD] hover:border-[#0B6B3A]'
              }`}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
          {shareNote && (
            <p role="status" className="text-sm font-semibold text-[#0B6B3A]">
              {shareNote}
            </p>
          )}
          <p className="text-sm text-[#3B4C43]">
            Applications are filled out on paper at the shelter after meeting the animal in person.
          </p>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#D4DFD8]">
          <h2 className="font-display text-3xl text-[#14231B]">Similar sample pets</h2>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {similar.map((item) => (
              <PetCard
                key={item.id}
                pet={item}
                isFavorite={isFavorite(item.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
