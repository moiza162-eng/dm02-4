import React from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { RouteName } from '../types';

interface HeaderProps {
  currentRoute: RouteName;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onNavigate: (route: RouteName) => void;
  cartCount: number;
  onOpenCart: () => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

const NAV_ITEMS: Array<{ route: RouteName; label: string }> = [
  { route: 'home', label: 'Home' },
  { route: 'shop', label: 'Shop' },
  { route: 'about', label: 'About Us' },
  { route: 'contact', label: 'Contact Us' },
  { route: 'policies', label: 'Policies' },
];

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  searchQuery,
  onSearchChange,
  onNavigate,
  cartCount,
  onOpenCart,
  mobileMenuOpen,
  onToggleMobileMenu,
}) => {
  const handleSearchInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onSearchChange(val);
    if (val.trim().length > 0 && currentRoute !== 'shop') {
      onNavigate('shop');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFCF7]/95 backdrop-blur-sm border-b border-[#E9DDCF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="font-display text-2xl font-bold tracking-tight text-[#590D22] whitespace-nowrap shrink-0"
          aria-label="Motto home"
        >
          Motto
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              currentRoute === item.route ||
              (item.route === 'shop' && currentRoute === 'product');
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#590D22] border-[#590D22]'
                    : 'text-[#24171A]/80 border-transparent hover:text-[#590D22] hover:border-[#E9DDCF]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <label
            htmlFor="header-search"
            className="hidden sm:flex items-center gap-2 bg-[#F4EDE3] border border-[#E9DDCF] rounded-lg px-3 py-1.5 w-40 lg:w-48 focus-within:border-[#590D22] transition-colors"
          >
            <Search className="w-4 h-4 text-[#665559] shrink-0" aria-hidden="true" />
            <input
              id="header-search"
              type="search"
              value={searchQuery}
              onChange={handleSearchInput}
              placeholder="Search"
              aria-label="Search products"
              className="w-full bg-transparent text-sm text-[#24171A] placeholder-[#665559] focus:outline-none"
            />
          </label>

          <button
            id="cart-open"
            type="button"
            onClick={onOpenCart}
            aria-label={`Open cart (${cartCount} items)`}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-[#FFFCF7] bg-[#590D22] hover:bg-[#440819] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">{cartCount}</span>
          </button>

          <button
            id="menu-toggle"
            type="button"
            onClick={onToggleMobileMenu}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#590D22] hover:bg-[#E9DDCF]/60 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E9DDCF] bg-[#FFFCF7] px-4 py-4 space-y-3"
        >
          <label
            htmlFor="mobile-search"
            className="sm:hidden flex items-center gap-2 bg-[#F4EDE3] border border-[#E9DDCF] rounded-lg px-3 py-2"
          >
            <Search className="w-4 h-4 text-[#665559] shrink-0" aria-hidden="true" />
            <input
              id="mobile-search"
              type="search"
              value={searchQuery}
              onChange={handleSearchInput}
              placeholder="Search tees..."
              aria-label="Search products"
              className="w-full bg-transparent text-sm text-[#24171A] placeholder-[#665559] focus:outline-none"
            />
          </label>
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentRoute === item.route ||
                (item.route === 'shop' && currentRoute === 'product');
              return (
                <a
                  key={item.route}
                  href={`#${item.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.route);
                  }}
                  className={`px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E9DDCF]/60 text-[#590D22]'
                      : 'text-[#24171A] hover:bg-[#F4EDE3]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
