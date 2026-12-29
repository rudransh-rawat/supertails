import { useEffect, useState } from 'react';
import { Menu, Search, ShoppingCart, Star, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { formatINR } from '../data/catalog';

interface NavbarProps {
  cartCount: number;
  cartTotal: number;
  wishlistCount: number;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'delivery', label: 'Delivery & Payment' },
  { id: 'brands', label: 'Brands' },
  { id: 'blog', label: 'Blog' },
];

export function Navbar({
  cartCount,
  cartTotal,
  wishlistCount,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
  onNavigate,
  activeSection,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-2.5 px-3 sm:px-6'
          : 'py-4 px-4 sm:px-8 lg:px-10'
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1380px] items-center justify-between rounded-full transition-all duration-300 ${
          scrolled
            ? 'bg-mint-50/82 backdrop-blur-xl shadow-soft border border-forest-900/10 px-4 sm:px-6 py-2.5'
            : 'bg-transparent px-1 sm:px-2 py-1'
        }`}
      >
        {/* Left: Logo */}
        <button
          type="button"
          onClick={() => handleLink('home')}
          className="group focus:outline-none rounded-full"
          aria-label="Supertails Home"
        >
          <BrandLogo variant="dark" />
        </button>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLink(link.id)}
                className={`relative rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors ${
                  isActive
                    ? 'text-forest-900 font-semibold'
                    : 'text-forest-900/72 hover:text-forest-900'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-mint-300/45"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Search */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-forest-900 shadow-sm ring-1 ring-forest-900/8 transition-all hover:bg-white hover:scale-105"
            aria-label="Search products"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={2.2} />
          </button>

          {/* Wishlist Star Badge */}
          <button
            type="button"
            onClick={onOpenWishlist}
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-tangerine-500 shadow-sm ring-1 ring-forest-900/8 transition-all hover:bg-white hover:scale-105"
            aria-label={`Wishlist (${wishlistCount} saved)`}
          >
            <Star
              className="h-[22px] w-[22px]"
              fill="#FF6B1A"
              stroke="#FF6B1A"
              strokeWidth={1.5}
            />
            <span className="absolute inset-0 flex items-center justify-center pt-[1px] text-[10px] font-extrabold text-white pointer-events-none">
              {wishlistCount}
            </span>
          </button>

          {/* Cart Pill */}
          <button
            type="button"
            onClick={onOpenCart}
            className="flex h-10 items-center gap-2 rounded-full bg-white/95 pl-2.5 pr-3.5 text-forest-900 shadow-sm ring-1 ring-forest-900/8 transition-all hover:bg-white hover:shadow-soft hover:scale-[1.03]"
            aria-label={`Shopping cart (${cartCount} items, ${formatINR(cartTotal)})`}
          >
            <span className="relative flex items-center justify-center">
              <ShoppingCart className="h-[18px] w-[18px]" strokeWidth={2.2} />
              <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-forest-900 px-1 text-[9.5px] font-bold text-white">
                {cartCount}
              </span>
            </span>
            <span className="hidden sm:inline text-[0.88rem] font-bold tabular-nums">
              {formatINR(cartTotal)}
            </span>
          </button>

          {/* Profile Avatar */}
          <button
            type="button"
            onClick={() => handleLink('reviews')}
            className="hidden sm:flex h-10 w-10 overflow-hidden rounded-full ring-2 ring-white shadow-sm transition-transform hover:scale-105"
            aria-label="Member community profile"
            title="Supertails Club Member"
          >
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-forest-700 to-forest-900 text-xs font-bold text-mint-50">
              RM
            </div>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full bg-forest-900 text-white shadow-sm"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="mx-auto mt-2.5 max-w-[1380px] rounded-3xl bg-mint-50/96 p-4 shadow-elevated backdrop-blur-xl ring-1 ring-forest-900/10 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLink(link.id)}
                  className={`rounded-2xl px-4 py-3 text-left text-base font-semibold transition-colors ${
                    activeSection === link.id
                      ? 'bg-mint-300/60 text-forest-900'
                      : 'text-forest-900/80 hover:bg-mint-200/40'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
