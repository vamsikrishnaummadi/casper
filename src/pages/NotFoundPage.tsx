import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found — Casper Humane Society (Concept)',
    description: 'The requested page could not be found. Return to Adopt, Get Help, or Home.',
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24 text-center space-y-5">
      <p className="font-display text-6xl font-bold text-[#0B6B3A] tabular-nums">404</p>
      <h1 className="font-display text-3xl sm:text-4xl text-[#14231B]">
        We could not find that page
      </h1>
      <p className="text-[#3B4C43] max-w-lg mx-auto">
        The link may have moved or may not exist in this redesign concept. Here are a few helpful
        places to go next.
      </p>
      <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/adopt"
          className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full bg-[#0B6B3A] hover:bg-[#08502B] text-[#FFFFFF] font-bold"
        >
          Adopt
        </Link>
        <Link
          to="/help"
          className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full border-2 border-[#0B6B3A] text-[#0B6B3A] font-bold hover:bg-[#DDF7E5]"
        >
          Get Help
        </Link>
        <Link
          to="/"
          className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full border border-[#B8C7BD] text-[#14231B] font-bold hover:border-[#0B6B3A]"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
