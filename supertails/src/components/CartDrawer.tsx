import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import type { CartItem } from '../types';
import { FREE_DELIVERY_THRESHOLD, formatINR } from '../data/catalog';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearCart,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  const shippingFee = subtotal === 0 || remaining === 0 ? 0 : 99;
  const total = subtotal + shippingFee;

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClearCart();
    }, 600);
  };

  const handleClose = () => {
    setCheckedOut(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[80] bg-forest-950/45 backdrop-blur-sm"
          />
          <motion.aside
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 bottom-0 z-[85] flex w-full max-w-[440px] flex-col bg-mint-50 shadow-elevated"
            aria-label="Shopping cart"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-forest-900/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-tangerine-500" />
                <h2 className="text-xl font-extrabold tracking-tight text-forest-900">
                  Your Bag
                </h2>
                <span className="rounded-full bg-mint-300/70 px-2.5 py-0.5 text-xs font-bold text-forest-900">
                  {items.reduce((s, i) => s + i.quantity, 0)}
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-forest-900 ring-1 ring-forest-900/10 transition hover:bg-mint-200"
                aria-label="Close cart"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free Delivery Progress Bar */}
            {!checkedOut && items.length > 0 && (
              <div className="border-b border-forest-900/10 bg-white/70 px-6 py-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-forest-900">
                  <Truck className="h-4 w-4 text-tangerine-500" />
                  {remaining === 0 ? (
                    <span>You’ve unlocked FREE Express Delivery!</span>
                  ) : (
                    <span>
                      Add{' '}
                      <span className="font-extrabold text-tangerine-500">
                        {formatINR(remaining)}
                      </span>{' '}
                      more for FREE Delivery
                    </span>
                  )}
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-mint-200">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                    className={`h-full rounded-full ${
                      remaining === 0
                        ? 'bg-gradient-to-r from-forest-700 to-mint-400'
                        : 'bg-gradient-to-r from-tangerine-500 to-tangerine-400'
                    }`}
                  />
                </div>
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {checkedOut ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-mint-300/60 text-forest-900">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-forest-900">
                    Order Confirmed!
                  </h3>
                  <p className="mt-2 max-w-[280px] text-sm text-forest-900/70">
                    Our packing crew is prepping your pets’ goodies with plastic-free kraft wrap. (Demo checkout)
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 rounded-full bg-forest-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-forest-800"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-mint-200/70 text-forest-900">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-bold text-forest-900">
                    Your bag is currently empty
                  </h3>
                  <p className="mt-1.5 max-w-[250px] text-sm text-forest-900/65">
                    Explore curated picks for dogs, cats, rabbits, and snails to fill it up!
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 rounded-full bg-tangerine-500 px-6 py-3 text-sm font-bold text-white shadow-orange transition hover:bg-tangerine-600"
                  >
                    Browse Products
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {items.map(({ product, quantity }) => (
                      <motion.li
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        className="flex gap-4 rounded-3xl bg-white p-3.5 shadow-sm ring-1 ring-forest-900/6"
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
                              <span className="text-[10px] font-bold uppercase tracking-wider text-forest-900/50">
                                {product.category}
                              </span>
                              <h4 className="text-sm font-bold leading-snug text-forest-900">
                                {product.name}
                              </h4>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemove(product.id)}
                              className="rounded-full p-1.5 text-forest-900/40 transition hover:bg-red-50 hover:text-red-500"
                              aria-label={`Remove ${product.name}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-2 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full bg-mint-50 p-1 ring-1 ring-forest-900/10">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(product.id, -1)}
                                className="flex h-6 w-6 items-center justify-center rounded-full text-forest-900 transition hover:bg-white"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-7 text-center text-xs font-extrabold tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(product.id, 1)}
                                className="flex h-6 w-6 items-center justify-center rounded-full text-forest-900 transition hover:bg-white"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <span className="text-sm font-extrabold tabular-nums text-forest-900">
                              {formatINR(product.price * quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {!checkedOut && items.length > 0 && (
              <div className="border-t border-forest-900/10 bg-white px-6 py-5">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-forest-900/70">
                    <span>Subtotal</span>
                    <span className="font-semibold tabular-nums text-forest-900">
                      {formatINR(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-forest-900/70">
                    <span>Express Shipping</span>
                    <span className="font-semibold text-forest-900">
                      {shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-dashed border-forest-900/15 pt-3 text-base font-extrabold text-forest-900">
                    <span>Total</span>
                    <span className="tabular-nums">{formatINR(total)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="group mt-4 flex w-full items-center justify-between rounded-full bg-tangerine-500 pl-6 pr-2 py-2 text-sm font-bold text-white shadow-orange transition hover:bg-tangerine-600"
                >
                  <span>Proceed to Checkout</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-tangerine-500 transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
