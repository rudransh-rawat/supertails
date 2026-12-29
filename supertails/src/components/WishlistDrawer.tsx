import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingCart, Star, Trash2, X } from 'lucide-react';
import type { Product } from '../types';
import { formatINR } from '../data/catalog';

interface WishlistDrawerProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  products,
  onClose,
  onRemove,
  onMoveToCart,
}: WishlistDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-forest-950/45 backdrop-blur-sm"
          />
          <motion.aside
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 bottom-0 z-[85] flex w-full max-w-[420px] flex-col bg-mint-50 shadow-elevated"
            aria-label="Wishlist"
          >
            <div className="flex items-center justify-between border-b border-forest-900/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <Star className="h-5 w-5 text-tangerine-500" fill="#FF6B1A" />
                <h2 className="text-xl font-extrabold tracking-tight text-forest-900">
                  Saved Picks
                </h2>
                <span className="rounded-full bg-tangerine-500/15 px-2.5 py-0.5 text-xs font-bold text-tangerine-600">
                  {products.length}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-forest-900 ring-1 ring-forest-900/10 transition hover:bg-mint-200"
                aria-label="Close wishlist"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {products.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-tangerine-500/12 text-tangerine-500">
                    <Star className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-bold text-forest-900">No saved favorites yet</h3>
                  <p className="mt-1.5 max-w-[240px] text-sm text-forest-900/65">
                    Tap the star on any dog, cat, rabbit, or snail item to bookmark it here.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {products.map((product) => (
                    <li
                      key={product.id}
                      className="flex gap-3.5 rounded-3xl bg-white p-3.5 shadow-sm ring-1 ring-forest-900/6"
                    >
                      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-mint-50">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="text-sm font-bold text-forest-900">
                              {product.name}
                            </h4>
                            <p className="mt-0.5 text-xs font-extrabold text-forest-900/80">
                              {formatINR(product.price)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(product.id)}
                            className="rounded-full p-1.5 text-forest-900/40 hover:bg-red-50 hover:text-red-500"
                            aria-label={`Remove ${product.name} from wishlist`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onMoveToCart(product)}
                          className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-forest-900 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-tangerine-500"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                          Add to Bag
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
