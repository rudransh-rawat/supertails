import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus, Search, X } from 'lucide-react';
import type { PetCategory, Product } from '../types';
import { CATEGORIES, formatINR } from '../data/catalog';

interface SearchModalProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onSelectCategory: (category: PetCategory) => void;
}

export function SearchModal({
  open,
  products,
  onClose,
  onSelectProduct,
  onQuickAdd,
  onSelectCategory,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [query, products]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-forest-950/50 backdrop-blur-sm"
          />
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: -24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed left-1/2 top-[8vh] z-[85] w-[calc(100%-2rem)] max-w-[680px] -translate-x-1/2 overflow-hidden rounded-[2rem] bg-mint-50 shadow-elevated ring-1 ring-forest-900/12"
            role="dialog"
            aria-modal="true"
            aria-label="Search Supertails catalog"
          >
            {/* Input row */}
            <div className="flex items-center gap-3 border-b border-forest-900/10 bg-white px-5 py-4">
              <Search className="h-5 w-5 text-forest-900/50" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search orthopedic bed, cat teaser, hay rack, snail moss..."
                className="w-full bg-transparent text-base font-medium text-forest-900 placeholder:text-forest-900/40 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs font-bold text-forest-900/50 hover:text-forest-900"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-mint-100 text-forest-900 hover:bg-mint-200"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick pet chips */}
            <div className="flex flex-wrap items-center gap-2 border-b border-forest-900/8 px-5 py-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-forest-900/45 mr-1">
                Browse:
              </span>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.id);
                    onClose();
                  }}
                  className="rounded-full bg-white px-3 py-1 text-xs font-bold text-forest-900 ring-1 ring-forest-900/10 transition hover:bg-mint-300"
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-4">
              {results.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-base font-bold text-forest-900">
                    No matches for “{query}”
                  </p>
                  <p className="mt-1 text-sm text-forest-900/60">
                    Try searching for “bed”, “hideout”, “hay”, or “terrarium”.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {results.map((product) => (
                    <div
                      key={product.id}
                      className="group flex items-center gap-3 rounded-2xl bg-white p-2.5 ring-1 ring-forest-900/6 transition hover:shadow-soft"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onSelectProduct(product);
                          onClose();
                        }}
                        className="flex flex-1 items-center gap-3 text-left"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-14 w-14 rounded-xl bg-mint-50 object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-tangerine-500">
                            {product.category}
                          </p>
                          <p className="truncate text-sm font-bold text-forest-900">
                            {product.name}
                          </p>
                          <p className="text-xs font-extrabold text-forest-900/75">
                            {formatINR(product.price)}
                          </p>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint-100 text-forest-900 transition hover:bg-tangerine-500 hover:text-white"
                        aria-label={`Quick add ${product.name}`}
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {results.length > 0 && (
                <div className="mt-3 flex justify-end px-1">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory('all');
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-forest-900/70 hover:text-tangerine-500"
                  >
                    View all {products.length} products <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
