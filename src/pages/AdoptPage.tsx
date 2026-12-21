import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import type { PetAgeGroup, PetRecord, PetSex, PetSize, PetSpecies } from '../content/pets';
import { SITE } from '../content/site';
import { getPets } from '../services/pets';
import { useFavorites } from '../hooks/useFavorites';
import { usePageMeta } from '../hooks/usePageMeta';
import { PetCard } from '../components/PetCard';

export function AdoptPage() {
  usePageMeta({
    title: 'Adopt a Pet — Casper Humane Society (Concept)',
    description:
      'Browse sample adoptable dogs, cats, and small animals with URL filters for species, size, age group, sex, and name search.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const [pets, setPets] = useState<PetRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { favorites, isFavorite, toggleFavorite } = useFavorites();

  const species = (searchParams.get('species') ?? '') as '' | PetSpecies;
  const size = (searchParams.get('size') ?? '') as '' | PetSize;
  const ageGroup = (searchParams.get('age') ?? '') as '' | PetAgeGroup;
  const sex = (searchParams.get('sex') ?? '') as '' | PetSex;
  const savedOnly = searchParams.get('saved') === '1';
  const query = searchParams.get('q') ?? '';

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);
    getPets()
      .then((data) => {
        if (!active) return;
        setPets(data);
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
  }, []);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return pets.filter((pet) => {
      if (species && pet.species !== species) return false;
      if (size && pet.size !== size) return false;
      if (ageGroup && pet.ageGroup !== ageGroup) return false;
      if (sex && pet.sex !== sex) return false;
      if (savedOnly && !favorites.includes(pet.id)) return false;
      if (needle && !pet.name.toLowerCase().includes(needle) && !pet.breed.toLowerCase().includes(needle)) {
        return false;
      }
      return true;
    });
  }, [pets, species, size, ageGroup, sex, savedOnly, favorites, query]);

  const hasFilters = Boolean(species || size || ageGroup || sex || savedOnly || query.trim());

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="max-w-3xl">
        <h1 className="font-display text-4xl sm:text-5xl text-[#14231B]">
          Adoptable animals (sample)
        </h1>
        <p className="mt-3 text-[#3B4C43]">
          All 12 listings below are invented sample profiles for this redesign concept. Visit the
          shelter during open hours ({SITE.hoursShort}) or call{' '}
          <a href={SITE.phoneHref} className="font-bold text-[#0B6B3A] underline tabular-nums">
            {SITE.phoneDisplay}
          </a>{' '}
          to meet real animals.
        </p>
        <p className="mt-2 text-sm text-[#3B4C43]">
          Please note: adoptions begin in person with a paper application.{' '}
          <Link to="/adoption-process" className="font-bold text-[#0B6B3A] underline">
            Read how adoption works
          </Link>
          .
        </p>
      </div>

      {/* Filter bar */}
      <form
        onSubmit={(e) => e.preventDefault()}
        aria-label="Filter sample pets"
        className="mt-8 p-5 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end"
      >
        <div className="lg:col-span-2">
          <label htmlFor="filter-q" className="block text-sm font-bold text-[#14231B]">
            Search by name
          </label>
          <div className="relative mt-1">
            <Search
              className="w-4 h-4 text-[#3B4C43] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="filter-q"
              type="search"
              value={query}
              onChange={(e) => updateParam('q', e.target.value)}
              placeholder="e.g. Maple"
              className="w-full min-h-[46px] pl-10 pr-3 rounded-xl border border-[#B8C7BD] bg-[#FBFAF6] text-[#14231B]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="filter-species" className="block text-sm font-bold text-[#14231B]">
            Species
          </label>
          <select
            id="filter-species"
            value={species}
            onChange={(e) => updateParam('species', e.target.value)}
            className="mt-1 w-full min-h-[46px] px-3 rounded-xl border border-[#B8C7BD] bg-[#FBFAF6] text-[#14231B]"
          >
            <option value="">All species</option>
            <option value="dog">Dogs</option>
            <option value="cat">Cats</option>
            <option value="small">Small animals</option>
          </select>
        </div>

        <div>
          <label htmlFor="filter-size" className="block text-sm font-bold text-[#14231B]">
            Size
          </label>
          <select
            id="filter-size"
            value={size}
            onChange={(e) => updateParam('size', e.target.value)}
            className="mt-1 w-full min-h-[46px] px-3 rounded-xl border border-[#B8C7BD] bg-[#FBFAF6] text-[#14231B]"
          >
            <option value="">Any size</option>
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
        </div>

        <div>
          <label htmlFor="filter-age" className="block text-sm font-bold text-[#14231B]">
            Age group
          </label>
          <select
            id="filter-age"
            value={ageGroup}
            onChange={(e) => updateParam('age', e.target.value)}
            className="mt-1 w-full min-h-[46px] px-3 rounded-xl border border-[#B8C7BD] bg-[#FBFAF6] text-[#14231B]"
          >
            <option value="">Any age</option>
            <option value="young">Puppy / kitten</option>
            <option value="adult">Adult</option>
            <option value="senior">Senior</option>
          </select>
        </div>

        <div>
          <label htmlFor="filter-sex" className="block text-sm font-bold text-[#14231B]">
            Sex
          </label>
          <select
            id="filter-sex"
            value={sex}
            onChange={(e) => updateParam('sex', e.target.value)}
            className="mt-1 w-full min-h-[46px] px-3 rounded-xl border border-[#B8C7BD] bg-[#FBFAF6] text-[#14231B]"
          >
            <option value="">Any sex</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="unknown">Ask staff</option>
          </select>
        </div>
      </form>

      {/* Result bar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-base font-semibold text-[#14231B] tabular-nums">
          {loading ? 'Loading animals…' : `${filtered.length} ${filtered.length === 1 ? 'sample animal' : 'sample animals'} shown`}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-pressed={savedOnly}
            onClick={() => updateParam('saved', savedOnly ? '' : '1')}
            className={`min-h-[44px] px-4 rounded-full border font-bold text-sm transition-colors cursor-pointer ${
              savedOnly
                ? 'bg-[#0B6B3A] text-[#FFFFFF] border-[#0B6B3A]'
                : 'bg-[#FFFFFF] text-[#14231B] border-[#B8C7BD] hover:border-[#0B6B3A]'
            }`}
          >
            Favourites only ({favorites.length})
          </button>

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="min-h-[44px] px-4 rounded-full text-sm font-bold text-[#0B6B3A] underline underline-offset-4 cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* States */}
      {loading && (
        <div role="status" className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-[360px] rounded-2xl bg-[#EEF4F0] border border-[#D4DFD8]"
            />
          ))}
        </div>
      )}

      {error && (
        <div role="alert" className="mt-8 p-8 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8] text-center">
          <h2 className="font-display text-2xl text-[#14231B]">Unable to load animals</h2>
          <p className="mt-2 text-[#3B4C43]">
            Please call the shelter at {SITE.phoneDisplay} or try again shortly.
          </p>
        </div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="mt-8 p-10 rounded-2xl bg-[#FFFFFF] border border-[#D4DFD8] text-center max-w-xl mx-auto">
          <h2 className="font-display text-2xl text-[#14231B]">No animals match those filters</h2>
          <p className="mt-2 text-[#3B4C43]">
            Try clearing one or more filters to browse all sample pets, or call the shelter at{' '}
            <a href={SITE.phoneHref} className="font-bold text-[#0B6B3A] underline tabular-nums">
              {SITE.phoneDisplay}
            </a>{' '}
            to ask about new arrivals.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 min-h-[48px] px-6 rounded-full bg-[#0B6B3A] hover:bg-[#08502B] text-[#FFFFFF] font-bold cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((pet, idx) => (
            <PetCard
              key={pet.id}
              pet={pet}
              lazy={idx >= 3}
              isFavorite={isFavorite(pet.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
