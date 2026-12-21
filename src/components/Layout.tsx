import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ExternalLink, Heart, MapPin, Menu, PawPrint, Phone, X } from 'lucide-react';
import { SITE } from '../content/site';
import { getShelterOpenStatus } from '../utils/hours';

interface LayoutProps {
  children: ReactNode;
}

const NAV_ITEMS = [
  { to: '/adopt', label: 'Adopt' },
  { to: '/give', label: 'Give' },
  { to: '/volunteer', label: 'Volunteer' },
  { to: '/help', label: 'Get Help' },
  { to: '/events', label: 'Events' },
  { to: '/about', label: 'About' },
];

export function Layout({ children }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const status = getShelterOpenStatus();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFAF6] text-[#14231B] pb-20 md:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-3 focus:rounded-lg focus:bg-[#3F5BE0] focus:text-[#FFFFFF] focus:font-bold"
      >
        Skip to main content
      </a>

      {/* Always-visible slim concept bar */}
      <div className="no-print bg-[#14231B] text-[#FFFFFF] text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span>{SITE.unofficialBarText}</span>
          <a
            href={SITE.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold underline underline-offset-4 text-[#DDF7E5] hover:text-[#FFFFFF] whitespace-nowrap"
          >
            <span>{SITE.unofficialBarLinkLabel}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Main sticky header */}
      <header className="no-print sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#D4DFD8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4">
          <Link
            to="/"
            className="font-display text-lg sm:text-xl font-bold text-[#0B6B3A] whitespace-nowrap shrink-0 inline-flex items-center min-h-[44px]"
          >
            {SITE.name}
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-6 text-base font-semibold text-[#14231B]"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0 underline-offset-8 transition-colors ${
                    isActive
                      ? 'text-[#0B6B3A] underline decoration-2'
                      : 'text-[#14231B] hover:text-[#0B6B3A] hover:underline'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={SITE.officialDonateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full bg-[#0B6B3A] hover:bg-[#08502B] text-[#FFFFFF] text-base font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Donate</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl border border-[#D4DFD8] text-[#14231B] hover:bg-[#DDF7E5] cursor-pointer"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile / tablet dropdown menu */}
        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="lg:hidden bg-[#FFFFFF] border-t border-[#D4DFD8] px-4 sm:px-6 py-4 space-y-1"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center min-h-[48px] px-3 rounded-xl text-base font-bold ${
                    isActive
                      ? 'bg-[#DDF7E5] text-[#0B6B3A]'
                      : 'text-[#14231B] hover:bg-[#F1F8F3]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-3 border-t border-[#D4DFD8] text-sm text-[#3B4C43] space-y-1">
              <p className="font-bold text-[#14231B]">
                {status.label} · {SITE.hoursShort}
              </p>
              <p>{SITE.holidayNote}</p>
            </div>
            <div className="pt-3">
              <a
                href={SITE.officialDonateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 min-h-[48px] w-full rounded-full bg-[#0B6B3A] hover:bg-[#08502B] text-[#FFFFFF] font-bold"
              >
                <span>Donate on official site</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="no-print bg-[#14231B] text-[#FFFFFF] mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-3">
            <p className="font-display text-2xl font-bold text-[#DDF7E5]">{SITE.name}</p>
            <p className="text-sm text-[#E4EDE7] leading-relaxed">{SITE.statusSummary}</p>
            <p className="text-sm font-bold text-[#DDF7E5]">
              {status.label} · {SITE.hoursShort}
            </p>
            <p className="text-sm text-[#CBD9D0]">{SITE.hoursClosed}. {SITE.holidayNote}.</p>
          </div>

          <div className="space-y-2.5 text-sm">
            <h2 className="font-display text-lg font-bold text-[#FFFFFF]">Visit and contact</h2>
            <p className="text-[#E4EDE7]">{SITE.address}</p>
            <p>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-[#DDF7E5] hover:text-[#FFFFFF] inline-flex items-center min-h-[44px]"
              >
                Directions on Google Maps
              </a>
            </p>
            <p>
              <a
                href={SITE.phoneHref}
                className="underline underline-offset-4 text-[#FFFFFF] hover:text-[#DDF7E5] font-bold tabular-nums inline-flex items-center min-h-[44px]"
              >
                {SITE.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={SITE.emailHref}
                className="underline underline-offset-4 text-[#DDF7E5] hover:text-[#FFFFFF] inline-flex items-center min-h-[44px]"
              >
                {SITE.email}
              </a>
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <h2 className="font-display text-lg font-bold text-[#FFFFFF]">Explore</h2>
            <ul className="space-y-1">
              <li>
                <Link to="/adopt" className="inline-flex items-center min-h-[40px] hover:underline text-[#E4EDE7]">
                  Adoptable animals
                </Link>
              </li>
              <li>
                <Link to="/adoption-process" className="inline-flex items-center min-h-[40px] hover:underline text-[#E4EDE7]">
                  How adoption works &amp; fees
                </Link>
              </li>
              <li>
                <Link to="/give" className="inline-flex items-center min-h-[40px] hover:underline text-[#E4EDE7]">
                  Ways to give
                </Link>
              </li>
              <li>
                <Link to="/volunteer" className="inline-flex items-center min-h-[40px] hover:underline text-[#E4EDE7]">
                  Volunteer
                </Link>
              </li>
              <li>
                <Link to="/help" className="inline-flex items-center min-h-[40px] hover:underline text-[#E4EDE7]">
                  Get help
                </Link>
              </li>
              <li>
                <Link to="/events" className="inline-flex items-center min-h-[40px] hover:underline text-[#E4EDE7]">
                  Programs and events
                </Link>
              </li>
              <li>
                <Link to="/about" className="inline-flex items-center min-h-[40px] hover:underline text-[#E4EDE7]">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 text-sm">
            <h2 className="font-display text-lg font-bold text-[#FFFFFF]">Community &amp; follow</h2>
            <ul className="space-y-1.5 text-[#E4EDE7]">
              {SITE.memberships.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="pt-2 flex flex-col gap-1">
              {SITE.social.map((soc) => (
                <a
                  key={soc.url}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[40px] text-[#DDF7E5] underline underline-offset-4 hover:text-[#FFFFFF]"
                >
                  {soc.label}: {soc.handle}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#283E32]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-sm text-[#CBD9D0]">
            <p>Unofficial redesign concept for Casper Humane Society.</p>
            <a
              href={SITE.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 text-[#DDF7E5] hover:text-[#FFFFFF]"
            >
              Official website
            </a>
          </div>
        </div>
      </footer>

      {/* Fixed Mobile Bottom Bar */}
      <nav
        aria-label="Mobile quick actions"
        className="no-print md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF] border-t border-[#D4DFD8] grid grid-cols-4"
      >
        <Link
          to="/adopt"
          className="min-h-[60px] flex flex-col items-center justify-center gap-0.5 text-xs font-bold text-[#14231B] hover:bg-[#DDF7E5]"
        >
          <PawPrint className="w-5 h-5 text-[#0B6B3A]" aria-hidden="true" />
          <span>Adopt</span>
        </Link>
        <a
          href={SITE.officialDonateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[60px] flex flex-col items-center justify-center gap-0.5 text-xs font-bold text-[#14231B] hover:bg-[#DDF7E5]"
        >
          <Heart className="w-5 h-5 text-[#0B6B3A]" aria-hidden="true" />
          <span>Donate</span>
        </a>
        <a
          href={SITE.phoneHref}
          className="min-h-[60px] flex flex-col items-center justify-center gap-0.5 text-xs font-bold text-[#14231B] hover:bg-[#DDF7E5]"
        >
          <Phone className="w-5 h-5 text-[#0B6B3A]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={SITE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[60px] flex flex-col items-center justify-center gap-0.5 text-xs font-bold text-[#14231B] hover:bg-[#DDF7E5]"
        >
          <MapPin className="w-5 h-5 text-[#0B6B3A]" aria-hidden="true" />
          <span>Directions</span>
        </a>
      </nav>
    </div>
  );
}
