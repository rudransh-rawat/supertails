import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { CartItem, PetCategory, Product, VideoReview } from './types';
import { PRODUCTS, VIDEO_REVIEWS } from './data/catalog';
import { useLenis } from './hooks/useLenis';
import { usePrefersReducedMotion } from './hooks/useMediaQuery';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CategoryShowcase } from './components/CategoryShowcase';
import { ProductGrid } from './components/ProductGrid';
import { TrustSection } from './components/TrustSection';
import { ReviewsCarousel } from './components/ReviewsCarousel';
import { BlogBrandsStrip } from './components/BlogBrandsStrip';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchModal } from './components/SearchModal';
import { ProductModal } from './components/ProductModal';
import { VideoModal } from './components/VideoModal';
import { Toast } from './components/Toast';

const CART_KEY = 'supertails_cart_v1';
const WISHLIST_KEY = 'supertails_wishlist_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  // Seed one beloved bestseller so live cart count & ₹ total shine on first visit
  return [{ product: PRODUCTS[0], quantity: 1 }];
}

function loadInitialWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  return ['cozy-hideout-house', 'dewdrop-terrarium', 'birch-chew-tunnel'];
}

export function App() {
  const reducedMotion = usePrefersReducedMotion();
  const lenisRef = useLenis(!reducedMotion);

  const [activeCategory, setActiveCategory] = useState<PetCategory>('all');
  const [activeSection, setActiveSection] = useState('home');
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadInitialWishlist);

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoReview | null>(null);

  const [toast, setToast] = useState<{ message: string; type: 'cart' | 'wishlist' } | null>(
    null
  );
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  // Track active nav section using document-absolute coordinates
  useEffect(() => {
    const ids = ['home', 'shop', 'delivery', 'brands', 'blog'];
    const onScroll = () => {
      const scrollY = window.scrollY + 200;
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const absTop = el.getBoundingClientRect().top + window.scrollY;
          if (absTop <= scrollY) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = useCallback((message: string, type: 'cart' | 'wishlist' = 'cart') => {
    setToast({ message, type });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const el = document.getElementById(sectionId);
      if (!el) return;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(el, { offset: -20, duration: 1.1 });
      } else {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [lenisRef, reducedMotion]
  );

  const handleSelectCategoryAndScroll = useCallback(
    (category: PetCategory) => {
      setActiveCategory(category);
      window.setTimeout(() => scrollToSection('shop'), 60);
    },
    [scrollToSection]
  );

  const handleAddToCart = useCallback(
    (product: Product, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((i) => i.product.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + quantity }
              : i
          );
        }
        return [...prev, { product, quantity }];
      });
      showToast(`Added ${product.name} to bag`, 'cart');
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleToggleWishlist = useCallback(
    (product: Product) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast(`Removed from Saved Picks`, 'wishlist');
          return prev.filter((id) => id !== product.id);
        }
        showToast(`Saved ${product.name}`, 'wishlist');
        return [...prev, product.id];
      });
    },
    [showToast]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );
  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart]
  );
  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );
  const linkedVideoProduct = useMemo(
    () =>
      activeVideo
        ? PRODUCTS.find((p) => p.id === activeVideo.productId)
        : undefined,
    [activeVideo]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-mint-50 text-forest-900">
        <ScrollProgressBar />

        <Navbar
          cartCount={cartCount}
          cartTotal={cartTotal}
          wishlistCount={wishlistIds.length}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenCart={() => setCartOpen(true)}
          onNavigate={scrollToSection}
          activeSection={activeSection}
        />

        <main>
          <HeroSection
            onExploreProducts={() => scrollToSection('shop')}
            onOpenFeaturedProduct={() => setSelectedProduct(PRODUCTS[0])}
            onOpenVideoReview={() => setActiveVideo(VIDEO_REVIEWS[0])}
            onSelectCategory={(pet) => handleSelectCategoryAndScroll(pet)}
          />

          <CategoryShowcase
            activeCategory={activeCategory}
            onSelectCategory={(pet) => handleSelectCategoryAndScroll(pet)}
          />

          <ProductGrid
            products={PRODUCTS}
            activeCategory={activeCategory}
            wishlistIds={wishlistIds}
            onChangeCategory={setActiveCategory}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(p) => handleAddToCart(p, 1)}
            onOpenProduct={setSelectedProduct}
          />

          <TrustSection />

          <ReviewsCarousel onPlayVideo={setActiveVideo} />

          <BlogBrandsStrip />
        </main>

        <Footer
          onSelectCategory={(pet) => handleSelectCategoryAndScroll(pet)}
          onNavigate={scrollToSection}
        />

        {/* Interactive Overlays */}
        <CartDrawer
          open={cartOpen}
          items={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemove={handleRemoveFromCart}
          onClearCart={handleClearCart}
        />

        <WishlistDrawer
          open={wishlistOpen}
          products={wishlistProducts}
          onClose={() => setWishlistOpen(false)}
          onRemove={(id) => setWishlistIds((prev) => prev.filter((x) => x !== id))}
          onMoveToCart={(product) => {
            handleAddToCart(product, 1);
            setWishlistOpen(false);
            setCartOpen(true);
          }}
        />

        <SearchModal
          open={searchOpen}
          products={PRODUCTS}
          onClose={() => setSearchOpen(false)}
          onSelectProduct={setSelectedProduct}
          onQuickAdd={(p) => handleAddToCart(p, 1)}
          onSelectCategory={handleSelectCategoryAndScroll}
        />

        <ProductModal
          product={selectedProduct}
          isSaved={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
          onClose={() => setSelectedProduct(null)}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
        />

        <VideoModal
          review={activeVideo}
          linkedProduct={linkedVideoProduct}
          onClose={() => setActiveVideo(null)}
          onShopProduct={(p) => {
            handleAddToCart(p, 1);
            setCartOpen(true);
          }}
        />

        <Toast message={toast?.message ?? null} type={toast?.type} />
      </div>
    </MotionConfig>
  );
}

export default App;
