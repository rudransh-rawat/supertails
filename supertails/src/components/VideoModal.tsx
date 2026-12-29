import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, ShoppingCart, Star, X } from 'lucide-react';
import type { Product, VideoReview } from '../types';
import { formatINR } from '../data/catalog';

interface VideoModalProps {
  review: VideoReview | null;
  linkedProduct?: Product;
  onClose: () => void;
  onShopProduct: (product: Product) => void;
}

export function VideoModal({
  review,
  linkedProduct,
  onClose,
  onShopProduct,
}: VideoModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && review) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [review, onClose]);

  return (
    <AnimatePresence>
      {review && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-forest-950/75 backdrop-blur-md"
          />
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="fixed inset-x-4 top-1/2 z-[85] mx-auto max-w-[760px] -translate-y-1/2 overflow-hidden rounded-[2.2rem] bg-forest-900 text-mint-50 shadow-elevated ring-1 ring-mint-50/15"
            role="dialog"
            aria-modal="true"
            aria-label={review.title}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close review preview"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-forest-950/70 text-white backdrop-blur-md transition hover:bg-tangerine-500"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="relative aspect-[4/4.6] bg-forest-950 overflow-hidden">
                <img
                  src={review.thumbnail}
                  alt={review.title}
                  className="h-full w-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-forest-950/25" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-tangerine-500 text-white shadow-orange">
                    <Play className="h-7 w-7 fill-current ml-1" />
                  </span>
                  <span className="rounded-full bg-forest-950/70 px-3 py-1 text-[11px] font-bold text-mint-200 backdrop-blur-md">
                    Interactive Reel Preview · {review.duration}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 h-1 rounded-full bg-white/25 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 12, ease: 'linear' }}
                    className="h-full w-full origin-left bg-tangerine-500"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <span className="rounded-full bg-mint-300/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-mint-300">
                    {review.petType} review
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight leading-tight">
                    {review.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-tangerine-400" fill="#FF8542" />
                    ))}
                    <span className="ml-1.5 text-xs font-semibold text-mint-100/70">
                      {review.views} views
                    </span>
                  </div>
                  <p className="mt-5 text-[0.95rem] leading-relaxed text-mint-100/85">
                    “{review.quote}”
                  </p>
                  <p className="mt-3 text-sm font-bold text-mint-300">
                    — {review.ownerName} &amp; {review.petName}{' '}
                    <span className="font-medium text-mint-100/50">({review.handle})</span>
                  </p>
                </div>

                {linkedProduct && (
                  <div className="mt-6 rounded-2xl bg-forest-950/65 p-3.5 ring-1 ring-mint-50/10 flex items-center gap-3">
                    <img
                      src={linkedProduct.image}
                      alt={linkedProduct.name}
                      className="h-14 w-14 rounded-xl object-cover bg-white"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-white">
                        {linkedProduct.name}
                      </p>
                      <p className="text-xs font-extrabold text-mint-300 tabular-nums">
                        {formatINR(linkedProduct.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onShopProduct(linkedProduct);
                      }}
                      className="inline-flex h-10 items-center gap-1.5 rounded-full bg-tangerine-500 px-4 text-xs font-bold text-white transition hover:bg-tangerine-600 whitespace-nowrap"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      Add
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
