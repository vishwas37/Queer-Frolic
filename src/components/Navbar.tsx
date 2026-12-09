import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, PenLine, X } from 'lucide-react';
import { FLAG_PALETTES } from '../data/seedData';
import type { FlagThemeId, TabId } from '../types/frolic';
import { DaisyPrismLogo } from './Illustrations';

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  flagTheme: FlagThemeId;
  onChangeFlagTheme: (theme: FlagThemeId) => void;
}

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'hangouts', label: 'Hangouts' },
  { id: 'zine', label: 'Zine' },
  { id: 'joy-wall', label: 'Joy Wall' },
  { id: 'playground', label: 'Playground' },
];

export function Navbar({
  activeTab,
  onSelectTab,
  flagTheme,
  onChangeFlagTheme,
}: NavbarProps) {
  const [moodOpen, setMoodOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activePalette = FLAG_PALETTES.find((p) => p.id === flagTheme) ?? FLAG_PALETTES[0];

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMoodOpen(false);
      }
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMoodOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleNavClick = (tab: TabId) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top pastel flag mood progress ribbon */}
      <div className="h-1.5 w-full flag-ribbon-gradient" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-3 sm:px-6 pt-2.5 pb-1.5">
        <div
          className="flex items-center justify-between gap-3 sm:gap-6 px-3.5 sm:px-5 py-2 rounded-full border-[1.5px] border-[#1E2620]/10 shadow-[0_8px_24px_-12px_rgba(30,38,32,0.12)]"
          style={{
            backgroundColor: 'rgba(255, 253, 249, 0.86)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        >
          {/* Left: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2620]"
          >
            <DaisyPrismLogo className="w-7 h-7 sm:w-8 sm:h-8 shrink-0" />
            <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#1E2620]">
              Queer Frolic
            </span>
          </button>

          {/* Center: Desktop Nav Links */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2620] ${
                    isActive
                      ? 'bg-[#1E2620] text-[#FCF9F3]'
                      : 'text-[#5A665D] hover:text-[#1E2620] hover:bg-[#1E2620]/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Flag Mood Switcher + Host/Write CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMoodOpen((prev) => !prev)}
                aria-expanded={moodOpen}
                aria-haspopup="menu"
                aria-label={`Flag Mood: ${activePalette.name}`}
                className="spring-btn flex items-center gap-2 px-3 py-2 rounded-full text-xs sm:text-sm font-medium text-[#1E2620] bg-[#FCF9F3] border-[1.5px] border-[#1E2620]/12 hover:border-[#1E2620]/25 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2620]"
              >
                <span className="flex items-center -space-x-1" aria-hidden="true">
                  {activePalette.colors.slice(0, 3).map((color) => (
                    <span
                      key={color.hex}
                      className="w-3.5 h-3.5 rounded-full border border-[#1E2620]/15"
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                </span>
                <span className="hidden sm:inline">Flag Mood</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#5A665D]" />
              </button>

              {moodOpen && (
                <div
                  role="menu"
                  aria-label="Choose a queer flag color theme"
                  className="absolute right-0 mt-2.5 w-64 rounded-[24px] bg-[#FFFFFF] border-[1.5px] border-[#1E2620]/12 shadow-[0_18px_40px_-14px_rgba(30,38,32,0.18)] p-2 z-50"
                >
                  <p className="px-3 pt-1.5 pb-2 font-mono-stamp text-[11px] uppercase tracking-wider text-[#5A665D]">
                    Tint the meadow
                  </p>
                  <div className="space-y-1">
                    {FLAG_PALETTES.map((palette) => {
                      const selected = palette.id === flagTheme;
                      return (
                        <button
                          key={palette.id}
                          type="button"
                          role="menuitemradio"
                          aria-checked={selected}
                          onClick={() => {
                            onChangeFlagTheme(palette.id);
                            setMoodOpen(false);
                          }}
                          className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl text-left text-sm transition-colors ${
                            selected
                              ? 'bg-[#FCF9F3] font-semibold text-[#1E2620] border border-[#1E2620]/12'
                              : 'text-[#1E2620] hover:bg-[#FCF9F3]'
                          }`}
                        >
                          <span className="truncate">{palette.name}</span>
                          <span className="flex h-3.5 w-14 rounded-full overflow-hidden border border-[#1E2620]/12 shrink-0">
                            {palette.colors.map((c) => (
                              <span
                                key={`${palette.id}-${c.name}`}
                                className="flex-1 h-full"
                                style={{ backgroundColor: c.hex }}
                              />
                            ))}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNavClick('studio')}
              aria-current={activeTab === 'studio' ? 'page' : undefined}
              className={`spring-btn hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2620] ${
                activeTab === 'studio'
                  ? 'bg-[#4B3073] text-[#FFFDF9]'
                  : 'bg-[#1E2620] text-[#FCF9F3] hover:bg-[#2F3B32]'
              }`}
            >
              <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Host / Write</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border-[1.5px] border-[#1E2620]/12 bg-[#FCF9F3] text-[#1E2620] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2620]"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden mt-2 p-3 rounded-[24px] bg-[#FFFFFF] border-[1.5px] border-[#1E2620]/12 shadow-[0_18px_36px_-14px_rgba(30,38,32,0.16)]"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-4 py-3 rounded-2xl text-sm font-medium text-left transition-colors ${
                      isActive
                        ? 'bg-[#1E2620] text-[#FCF9F3]'
                        : 'bg-[#FCF9F3] text-[#1E2620] hover:bg-[#E7F2EA]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNavClick('studio')}
                aria-current={activeTab === 'studio' ? 'page' : undefined}
                className={`px-4 py-3 rounded-2xl text-sm font-semibold text-left flex items-center gap-2 transition-colors ${
                  activeTab === 'studio'
                    ? 'bg-[#4B3073] text-[#FFFDF9]'
                    : 'bg-[#FDF3D7] text-[#6E5010]'
                }`}
              >
                <PenLine className="w-4 h-4" aria-hidden="true" />
                <span>Host / Write</span>
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
