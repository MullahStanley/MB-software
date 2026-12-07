import React, { useEffect, useRef } from 'react';
import {
  Compass,
  Activity,
  BookOpen,
  Book,
  Wind,
  FileText,
  Gamepad2,
  MessageSquareHeart,
  BarChart3,
  User,
  Check,
} from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  username: string;
  setUsername: (name: string) => void;
  onOpenTransparency: () => void;
  onOpenPro: () => void;
}

const MAIN_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'mbcare', label: 'MB Care' },
  { id: 'booking', label: 'Booking' },
  { id: 'underdev', label: 'Resources' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setCurrentTab, username, setUsername }) => {
  const isService = !['home', 'mbcare', 'booking', 'underdev', 'intake', 'approach'].includes(currentTab);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isEditingUser, setIsEditingUser] = React.useState(false);
  const [tempUser, setTempUser] = React.useState(username);
  const headerRef = useRef<HTMLElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setTempUser(username);
  }, [username]);

  // Close mobile menu on Escape or outside tap.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [mobileOpen]);

  // Keep the active service tab centered in the mobile horizontal nav.
  useEffect(() => {
    if (isService && activeTabRef.current) {
      activeTabRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [currentTab, isService]);

  const handleSaveUser = () => {
    if (tempUser.trim()) setUsername(tempUser.trim());
    setIsEditingUser(false);
  };

  if (isService) {
    const serviceItems = [
      { id: 'communities', label: 'Communities', icon: Compass },
      { id: 'calm', label: 'Breath & Sounds', icon: Wind },
      { id: 'journal', label: 'Journal', icon: BookOpen },
      { id: 'checkups', label: 'Check-up', icon: Activity },
      { id: 'articles', label: 'Articles', icon: FileText },
      { id: 'games', label: 'Calm Games', icon: Gamepad2 },
      { id: 'chat', label: 'Beacon AI', icon: MessageSquareHeart },
      { id: 'analytics', label: 'Impact', icon: BarChart3 },
    ];
    return (
      <header ref={headerRef} className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[var(--border-subtle)] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2">
            <button
              type="button"
              onClick={() => setCurrentTab('home')}
              aria-label="Mental Beacon Home"
              className="flex items-center gap-2 min-h-[44px] rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
            >
              <img src="/images/logo.png" alt="Mental Beacon" className="h-8 w-auto" />
            </button>

            <button
              type="button"
              onClick={() => setCurrentTab('home')}
              className="min-h-[40px] px-3 rounded-lg text-xs sm:text-sm font-semibold text-[var(--text-eyebrow)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-sage)]/30 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
            >
              ← Home
            </button>

            <div className="flex items-center gap-2">
              {isEditingUser ? (
                <div className="flex items-center gap-1 bg-[var(--bg-primary)] p-1 rounded-lg border border-[var(--border-subtle)]">
                  <input
                    aria-label="Edit display username"
                    value={tempUser}
                    onChange={(e) => setTempUser(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSaveUser();
                    }}
                    className="w-28 px-2 py-1 text-base sm:text-xs bg-white text-[var(--text-primary)] font-semibold rounded border border-[var(--border-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
                    autoFocus
                  />
                  <button
                    type="button"
                    aria-label="Save username"
                    onClick={handleSaveUser}
                    className="min-w-[36px] min-h-[36px] flex items-center justify-center bg-[var(--bg-banner-dark)] text-[var(--text-on-dark)] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
                  >
                    <Check className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsEditingUser(true)}
                  aria-label="Change username"
                  className="flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 text-xs rounded-lg bg-[var(--bg-primary)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
                >
                  <User className="w-3.5 h-3.5 text-[var(--text-eyebrow)]" aria-hidden="true" />
                  <span className="max-w-[96px] truncate font-semibold">@{username}</span>
                </button>
              )}
            </div>
          </div>

          <div className="relative">
            <nav
              aria-label="Service sections"
              className="flex gap-1.5 overflow-x-auto snap-x py-2 pr-6 scrollbar-none border-t border-[var(--border-subtle)]/70"
            >
              {serviceItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    ref={isActive ? activeTabRef : undefined}
                    type="button"
                    onClick={() => setCurrentTab(item.id)}
                    className={`snap-start flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 ${
                      isActive
                        ? 'bg-[var(--bg-banner-dark)] text-[var(--text-on-dark)]'
                        : 'text-[var(--text-body)]/85 hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-sage)]/30'
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 ${isActive ? 'text-[var(--text-accent-gold)]' : 'text-[var(--text-eyebrow)]'}`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white/95 to-transparent sm:hidden"
            />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header ref={headerRef} className="sticky top-0 z-40 bg-[var(--bg-primary)]/95 backdrop-blur-md border-b border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            type="button"
            onClick={() => {
              setCurrentTab('home');
              setMobileOpen(false);
            }}
            aria-label="Mental Beacon Home"
            className="flex items-center gap-2 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
          >
            <img
              src="/images/logo.png"
              alt="Mental Beacon"
              className="h-9 w-auto transition-transform group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
            />
          </button>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {MAIN_LINKS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setCurrentTab(l.id)}
                className={`relative py-1 text-sm font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 rounded ${
                  currentTab === l.id
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-body)]/75 hover:text-[var(--text-primary)]'
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-0.5 left-0 h-0.5 bg-[var(--text-primary)] transition-all duration-300 motion-reduce:transition-none ${
                    currentTab === l.id ? 'w-full' : 'w-0'
                  }`}
                />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setCurrentTab('booking')}
              className="hidden sm:inline-flex items-center min-h-[40px] px-4 py-2 rounded-full bg-[var(--bg-banner-dark)] text-[var(--text-on-dark)] text-xs font-semibold hover:bg-[var(--accent-primary)] active:translate-y-px transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
            >
              Book a session
            </button>
            <button
              type="button"
              className="md:hidden flex items-center justify-center w-11 h-11 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-card-sage)]/40 active:scale-95 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span className="relative inline-block w-7 h-7" style={{ perspective: '600px' }}>
                <span
                  className="absolute inset-0 transition-transform duration-500 motion-reduce:transition-none"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: mobileOpen ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  <span className="absolute inset-0 flex items-center justify-center" style={{ backfaceVisibility: 'hidden' }}>
                    <Book className="w-7 h-7" aria-hidden="true" />
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                    <BookOpen className="w-7 h-7" aria-hidden="true" />
                  </span>
                </span>
              </span>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden pb-4 pt-2 border-t border-[var(--border-subtle)] space-y-1.5 animate-page-in"
          >
            {MAIN_LINKS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  setCurrentTab(l.id);
                  setMobileOpen(false);
                }}
                className={`flex items-center w-full text-left min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 ${
                  currentTab === l.id
                    ? 'bg-[var(--bg-banner-dark)] text-[var(--text-on-dark)]'
                    : 'text-[var(--text-body)] hover:bg-[var(--bg-card-sage)]/35'
                }`}
              >
                {l.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setCurrentTab('articles');
                setMobileOpen(false);
              }}
              className={`flex items-center w-full text-left min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 ${
                currentTab === 'articles'
                  ? 'bg-[var(--bg-banner-dark)] text-[var(--text-on-dark)]'
                  : 'text-[var(--text-body)] hover:bg-[var(--bg-card-sage)]/35'
              }`}
            >
              Articles
            </button>
            <button
              type="button"
              onClick={() => {
                setCurrentTab('booking');
                setMobileOpen(false);
              }}
              className="sm:hidden flex items-center justify-center w-full min-h-[46px] mt-2 px-4 py-2.5 rounded-xl bg-[var(--accent-primary)] text-[var(--text-on-dark)] text-sm font-semibold active:translate-y-px transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
            >
              Book a session
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};
