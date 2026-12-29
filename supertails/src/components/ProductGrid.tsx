import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Plus, ShoppingCart, Star } from 'lucide-react';
import type { PetCategory, Product } from '../types';
import { CATEGORIES, formatINR } from '../data/catalog';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

interface ProductGridProps {
  products: Product[];
  activeCategory: PetCategory;
  wishlistIds: string[];
  onChangeCategory: (category: PetCategory) => void;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
}

const FILTER_TABS: { id: PetCategory; label: string }[] = [
  { id: 'all', label: 'All Pets' },
  ...CATEGORIES.map((c) => ({ id: c.id as PetCategory, label: c.label })),
];

export function ProductGrid({
  products,
  activeCategory,
  wishlistIds,
  onChangeCategory,
  onToggleWishlist,
  onAddToCart,
  onOpenProduct,
}: ProductGridProps) {
  const reducedMotion = usePrefersReducedMotion();

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  return (
    <section
      id="shop"
      className="relative bg-white py-20 sm:py-24 lg:py-28 rounded-t-[2.75rem] sm:rounded-t-[3.5rem] shadow-[0_-12px_40px_-20px_rgba(10,74,28,0.12)]"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
        {/* Header & Filter Bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[580px]">
            <span className="inline-flex items-center gap-2 rounded-full bg-mint-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-forest-900 ring-1 ring-forest-900/10">
              <span className="h-2 w-2 rounded-full bg-tangerine-500" />
              Curated Essentials
            </span>
            <h2 className="mt-3 text-[clamp(2rem,3.7vw,3.1rem)] font-extrabold tracking-[-0.035em] leading-[1.05] text-forest-900">
              Bestsellers pets actually obsess over
            </h2>
          </div>

          {/* Animated Filter Tabs */}
          <div
            className="flex flex-wrap lg:flex-nowrap shrink-0 items-center gap-1.5 rounded-full bg-mint-50 p-1.5 ring-1 ring-forest-900/8 w-fit"
            role="tablist"
            aria-label="Filter products by pet type"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeCategory(tab.id)}
                  className={`relative rounded-full px-4 sm:px-5 py-2 text-sm font-bold whitespace-nowrap transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-forest-900/72 hover:text-forest-900'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="product-filter-pill"
                      className="absolute inset-0 rounded-full bg-forest-900 shadow-sm"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Count line */}
        <p className="mt-6 text-sm font-semibold text-forest-900/55">
          Showing <span className="text-forest-900 font-bold">{filtered.length}</span> curated{' '}
          {activeCategory === 'all' ? 'favorites across all pets' : `${activeCategory} essentials`}
        </p>

        {/* Product Grid */}
        <motion.div
          layout
          className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, index) => {
              const isSaved = wishlistIds.includes(product.id);
              const discount = product.originalPrice
                ? Math.round(
                    ((product.originalPrice - product.price) /
                      product.originalPrice) *
                      100
                  )
                : 0;

              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: 36, scale: 0.97 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  viewport={{ once: true, amount: 0.14 }}
                  transition={{
                    duration: 0.5,
                    delay: reducedMotion ? 0 : Math.min(index * 0.05, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-mint-50/75 p-3 ring-1 ring-forest-900/8 transition-all duration-300 hover:-translate-y-1.5 hover:bg-mint-50 hover:shadow-elevated"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[4/3.8] w-full overflow-hidden rounded-[1.5rem] bg-white">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="block h-full w-full focus:outline-none"
                      aria-label={`View details for ${product.name}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-107"
                      />
                    </button>

                    {/* Badges top-left */}
                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5 pointer-events-none">
                      {product.badge && (
                        <span className="rounded-full bg-forest-900 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-mint-50 shadow-sm">
                          {product.badge}
                        </span>
                      )}
                      {discount > 0 && (
                        <span className="rounded-full bg-tangerine-500 px-2.5 py-1 text-[10.5px] font-bold text-white shadow-sm">
                          -{discount}%
                        </span>
                      )}
                    </div>

                    {/* Wishlist Star Toggle top-right */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product)}
                      aria-label={
                        isSaved
                          ? `Remove ${product.name} from wishlist`
                          : `Save ${product.name} to wishlist`
                      }
                      className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 hover:scale-110 ${
                        isSaved
                          ? 'bg-tangerine-500 text-white shadow-orange'
                          : 'bg-white/90 text-forest-900/55 ring-1 ring-forest-900/10 hover:text-tangerine-500'
                      }`}
                    >
                      <Star
                        className="h-4 w-4"
                        fill={isSaved ? '#FFFFFF' : 'none'}
                        strokeWidth={2.2}
                      />
                    </button>

                    {/* Hover quick-view chip */}
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 text-[11px] font-bold text-forest-900 shadow-sm backdrop-blur-md opacity-0 translate-y-2 transition-all duration-250 group-hover:opacity-100 group-hover:translate-y-0"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Quick View
                    </button>
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col justify-between px-2 pt-4 pb-1.5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-forest-700">
                          {product.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-forest-900">
                          <Star
                            className="h-3.5 w-3.5 text-tangerine-500"
                            fill="#FF6B1A"
                          />
                          {product.rating.toFixed(1)}
                          <span className="font-medium text-forest-900/45">
                            ({product.reviewCount})
                          </span>
                        </span>
                      </div>

                      <h3 className="mt-1.5 text-[1.06rem] font-extrabold tracking-[-0.02em] text-forest-900 leading-snug">
                        <button
                          type="button"
                          onClick={() => onOpenProduct(product)}
                          className="text-left transition-colors hover:text-tangerine-500"
                        >
                          {product.name}
                        </button>
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[0.82rem] leading-relaxed text-forest-900/65">
                        {product.subtitle}
                      </p>
                    </div>

                    {/* Price + Quick Add Row */}
                    <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-forest-900/8">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-extrabold tracking-tight text-forest-900 tabular-nums">
                          {formatINR(product.price)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs font-semibold text-forest-900/40 line-through tabular-nums">
                            {formatINR(product.originalPrice)}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-forest-900 px-3.5 py-2 text-xs font-bold text-mint-50 transition-all duration-200 hover:bg-tangerine-500 hover:shadow-orange active:scale-95"
                        aria-label={`Add ${product.name} to cart`}
                      >
                        <ShoppingCart className="h-3.5 w-3.5" />
                        <span>Add</span>
                        <Plus className="h-3 w-3 -ml-0.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
