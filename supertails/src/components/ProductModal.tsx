import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, Plus, ShoppingCart, Star, X } from 'lucide-react';
import type { Product } from '../types';
import { formatINR } from '../data/catalog';

interface ProductModalProps {
  product: Product | null;
  isSaved: boolean;
  onClose: () => void;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductModal({
  product,
  isSaved,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: ProductModalProps) {
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [product?.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && product) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-forest-950/55 backdrop-blur-sm"
          />
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="fixed inset-x-4 top-1/2 z-[85] mx-auto max-h-[90vh] max-w-[920px] -translate-y-1/2 overflow-y-auto rounded-[2.25rem] bg-mint-50 shadow-elevated ring-1 ring-forest-900/10"
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-forest-900 shadow-sm ring-1 ring-forest-900/10 transition hover:bg-mint-200"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Image */}
              <div className="relative bg-white p-6 flex items-center justify-center min-h-[300px]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-[420px] w-full rounded-2xl object-cover"
                />
                {product.badge && (
                  <span className="absolute left-6 top-6 rounded-full bg-forest-900 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-mint-50">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Details */}
              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-full bg-mint-300/70 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-forest-900">
                      {product.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-forest-900">
                      <Star className="h-3.5 w-3.5 text-tangerine-500" fill="#FF6B1A" />
                      {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                    </span>
                  </div>

                  <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-forest-900">
                    {product.name}
                  </h2>
                  <p className="mt-1 text-sm font-medium text-forest-900/65">
                    {product.subtitle}
                  </p>

                  <div className="mt-4 flex items-baseline gap-3">
                    <span className="text-3xl font-extrabold tracking-tight text-forest-900 tabular-nums">
                      {formatINR(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-base font-semibold text-forest-900/40 line-through tabular-nums">
                        {formatINR(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-forest-900/78">
                    {product.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {product.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-[0.84rem] font-medium text-forest-900/82"
                      >
                        <span className="mt-0.5 flex h-4.5 w-4.5 h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-mint-300 text-forest-900">
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {product.dimensions && (
                    <p className="mt-4 text-xs font-bold text-forest-900/55">
                      Spec: <span className="text-forest-900">{product.dimensions}</span>
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center rounded-full bg-white p-1.5 ring-1 ring-forest-900/10">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-forest-900 hover:bg-mint-100"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-sm font-extrabold tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-forest-900 hover:bg-mint-100"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(product, qty);
                      onClose();
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-tangerine-500 px-6 py-3.5 text-sm font-bold text-white shadow-orange transition hover:bg-tangerine-600 whitespace-nowrap"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add · {formatINR(product.price * qty)}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product)}
                    aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
                    className={`flex h-12 w-12 items-center justify-center rounded-full ring-1 transition ${
                      isSaved
                        ? 'bg-tangerine-500 text-white ring-tangerine-500'
                        : 'bg-white text-forest-900 ring-forest-900/12 hover:text-tangerine-500'
                    }`}
                  >
                    <Star className="h-5 w-5" fill={isSaved ? '#FFFFFF' : 'none'} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
