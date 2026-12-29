import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Play, Plus, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { MagneticButton } from './MagneticButton';
import { formatINR } from '../data/catalog';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onExploreProducts: () => void;
  onOpenFeaturedProduct: () => void;
  onOpenVideoReview: () => void;
  onSelectCategory: (category: 'dogs' | 'cats' | 'rabbits' | 'snails') => void;
}

const HEADLINE_LINE_1 = ['Everything'];
const HEADLINE_LINE_2 = ['Your', 'Pets', 'Love'];

export function HeroSection({
  onExploreProducts,
  onOpenFeaturedProduct,
  onOpenVideoReview,
  onSelectCategory,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Kinetic headline scroll spread
      gsap.to('.hero-kinetic-left', {
        xPercent: -4,
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
      gsap.to('.hero-kinetic-right', {
        xPercent: 4,
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      // Layered 3D depth parallax for peeking pets (tucking behind bento bar)
      gsap.to('.peek-retriever', {
        yPercent: 24,
        scale: 0.96,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
      gsap.to('.peek-cat', {
        yPercent: 34,
        rotate: -2,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.65,
        },
      });
      gsap.to('.peek-rabbit', {
        yPercent: 30,
        rotate: 2,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.55,
        },
      });
      gsap.to('.peek-snail', {
        yPercent: 42,
        xPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.75,
        },
      });

      // Side widgets subtle drift
      gsap.to('.hero-widget-left', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
      gsap.to('.hero-widget-right', {
        yPercent: -22,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] lg:h-[100svh] lg:min-h-[780px] lg:max-h-[980px] flex-col justify-between overflow-x-clip bg-mint-50 pt-20 sm:pt-22 lg:pt-20"
    >
      {/* Subtle organic background glow blobs */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[960px] -translate-x-1/2 rounded-full bg-gradient-to-b from-mint-200/55 via-mint-100/30 to-transparent blur-3xl"
        aria-hidden="true"
      />

      {/* Main Hero Canvas */}
      <div className="relative mx-auto flex w-full max-w-[1380px] flex-1 flex-col items-center px-4 sm:px-8 lg:px-10">
        {/* Top Row: Floating Side Widgets + Massive Centered Headline */}
        <div className="relative z-20 mt-2 sm:mt-3 grid w-full grid-cols-1 items-center gap-4 lg:gap-6 lg:grid-cols-[215px_1fr_215px] xl:grid-cols-[235px_1fr_235px]">
          {/* Left Floating Featured Product Widget */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -28, y: 14 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="hero-widget-left hidden lg:flex flex-col items-center will-transform"
          >
            <button
              type="button"
              onClick={onOpenFeaturedProduct}
              className="group relative flex w-full flex-col items-center rounded-[1.85rem] bg-white/90 p-3.5 pt-3 text-center shadow-soft ring-1 ring-forest-900/8 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elevated"
            >
              <div className="relative w-full aspect-[4/3.4] overflow-hidden rounded-[1.35rem] bg-mint-50">
                <img
                  src="/images/hero-featured-house.png"
                  alt="Cozy Hideout House"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-106"
                />
                <span className="absolute right-2 bottom-2 flex h-10 w-10 items-center justify-center rounded-full bg-forest-900 text-white shadow-md transition-all duration-300 group-hover:bg-tangerine-500 group-hover:scale-110">
                  <ArrowUpRight className="h-4.5 w-4.5 h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
              <p className="mt-2.5 text-[0.82rem] font-semibold text-forest-900/78">
                Cozy Hideout House
              </p>
              <p className="mt-0.5 text-[1.05rem] font-extrabold tracking-tight text-forest-900 tabular-nums">
                {formatINR(1499)}
              </p>
            </button>
          </motion.div>

          {/* Centered Massive Kinetic Headline */}
          <div className="relative z-20 flex flex-col items-center text-center">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1.5 text-[10.5px] sm:text-[11.5px] font-bold uppercase tracking-[0.09em] sm:tracking-[0.12em] text-forest-900 shadow-sm ring-1 ring-forest-900/10 whitespace-nowrap"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-tangerine-500" />
              <span className="sm:hidden">Dogs · Cats · Rabbits · Snails</span>
              <span className="hidden sm:inline">Curated for Dogs · Cats · Rabbits · Snails</span>
            </motion.div>

            <h1 className="font-display font-bold tracking-[-0.03em] text-forest-900 leading-[0.98] select-none">
              <span className="block overflow-hidden pb-1">
                <span className="hero-kinetic-left inline-flex flex-wrap justify-center gap-x-[0.28em]">
                  {HEADLINE_LINE_1.map((word, idx) => (
                    <motion.span
                      key={word}
                      initial={reducedMotion ? false : { y: '105%', opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.72,
                        delay: 0.08 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block text-[clamp(2.85rem,7.2vw,6rem)] font-extrabold"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="hero-kinetic-right inline-flex flex-wrap justify-center gap-x-[0.26em] sm:gap-x-[0.28em]">
                  {HEADLINE_LINE_2.map((word, idx) => (
                    <motion.span
                      key={word}
                      initial={reducedMotion ? false : { y: '105%', opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.72,
                        delay: 0.18 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block text-[clamp(2.65rem,6.9vw,5.75rem)] font-extrabold"
                    >
                      {word}
                    </motion.span>
                  ))}
                </span>
              </span>
            </h1>

            {/* Compact mobile quick pills for the side widgets */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 lg:hidden">
              <button
                type="button"
                onClick={onOpenFeaturedProduct}
                className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-forest-900 shadow-sm ring-1 ring-forest-900/10"
              >
                <span className="h-2 w-2 rounded-full bg-tangerine-500" />
                Cozy Hideout · {formatINR(1499)}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onOpenVideoReview}
                className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-3.5 py-2 text-xs font-bold text-mint-50 shadow-sm"
              >
                <Play className="h-3 w-3 fill-current" />
                Watch Reviews
              </button>
            </div>
          </div>

          {/* Right Floating Video Review Widget */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 28, y: 14 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="hero-widget-right hidden lg:flex flex-col items-center will-transform"
          >
            <button
              type="button"
              onClick={onOpenVideoReview}
              className="group relative flex w-full flex-col overflow-hidden rounded-[1.85rem] bg-white p-2.5 text-center shadow-soft ring-1 ring-forest-900/8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elevated"
            >
              <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-[1.35rem]">
                <img
                  src="/images/hero-video-thumb.png"
                  alt="Pet parent unboxing Supertails package"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/35 via-transparent to-transparent" />
              </div>
              {/* Overlapping Play Button */}
              <div className="relative -mt-6 flex justify-center">
                <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-forest-900 text-white ring-4 ring-white shadow-lg transition-all duration-300 group-hover:bg-tangerine-500 group-hover:scale-110">
                  <Play className="h-4.5 w-4.5 h-[18px] w-[18px] fill-current ml-0.5" />
                </span>
              </div>
              <p className="px-2 pb-2 pt-1.5 text-[0.82rem] font-semibold leading-snug text-forest-900">
                Watch Product Reviews
                <span className="block text-[0.72rem] font-medium text-forest-900/55">
                  Reels &amp; YouTube Shorts
                </span>
              </p>
            </button>
          </motion.div>
        </div>

        {/* Peeking Pets Stage (Directly above the 3-column Bento Bar) */}
        <div className="relative z-10 mt-auto flex w-full items-end justify-center pt-5 sm:pt-4 lg:pt-0 -mb-[10px] sm:-mb-[16px] lg:-mb-[22px]">
          <div className="relative mx-auto grid w-full max-w-[1260px] grid-cols-12 items-end gap-0 pointer-events-none select-none">
            {/* Far Left: Tabby Cat */}
            <motion.button
              type="button"
              onClick={() => onSelectCategory('cats')}
              initial={reducedMotion ? false : { opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Shop Cat Essentials"
              className="peek-cat pointer-events-auto col-span-3 sm:col-span-3 flex items-end justify-center lg:justify-start lg:pl-8 -mr-4 sm:mr-0 pb-[2px] will-transform transition-transform duration-300 hover:-translate-y-2 focus:outline-none"
            >
              <img
                src="/images/hero-cat.png"
                alt="Tabby cat peeking playfully over the shelf"
                className="h-[115px] sm:h-[170px] lg:h-[205px] xl:h-[225px] w-auto object-contain object-bottom drop-shadow-[0_14px_20px_rgba(10,74,28,0.12)]"
              />
            </motion.button>

            {/* Center: Golden Retriever (Star Hero Peeker!) */}
            <motion.button
              type="button"
              onClick={() => onSelectCategory('dogs')}
              initial={reducedMotion ? false : { opacity: 0, y: 80, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Shop Dog Essentials"
              className="peek-retriever pointer-events-auto relative z-20 col-span-5 sm:col-span-4 flex items-end justify-center -mb-[12px] sm:-mb-[20px] lg:-mb-[26px] will-transform transition-transform duration-300 hover:-translate-y-2 focus:outline-none"
            >
              <img
                src="/images/hero-retriever.png"
                alt="Golden retriever peeking with paws over the center card"
                className="h-[180px] sm:h-[260px] lg:h-[295px] xl:h-[320px] w-auto object-contain object-bottom drop-shadow-[0_20px_30px_rgba(10,74,28,0.16)]"
              />
            </motion.button>

            {/* Center-Right: Cute Snail */}
            <motion.button
              type="button"
              onClick={() => onSelectCategory('snails')}
              initial={reducedMotion ? false : { opacity: 0, y: 50, x: 10 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.85, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Shop Snail Habitats & Care"
              className="peek-snail pointer-events-auto relative z-30 col-span-1 sm:col-span-2 flex items-end justify-center -ml-6 sm:-ml-8 lg:-ml-14 -mr-4 sm:mr-0 pb-[8px] sm:pb-[12px] will-transform transition-transform duration-300 hover:-translate-y-2 focus:outline-none"
            >
              <img
                src="/images/hero-snail.png"
                alt="Cute garden snail peeking curiously over the edge"
                className="h-[58px] sm:h-[90px] lg:h-[108px] xl:h-[120px] w-auto object-contain object-bottom drop-shadow-[0_10px_14px_rgba(10,74,28,0.14)]"
              />
            </motion.button>

            {/* Far Right: Fluffy Rabbit */}
            <motion.button
              type="button"
              onClick={() => onSelectCategory('rabbits')}
              initial={reducedMotion ? false : { opacity: 0, y: 65 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Shop Rabbit Essentials"
              className="peek-rabbit pointer-events-auto relative z-10 col-span-3 sm:col-span-3 flex items-end justify-center lg:justify-end lg:pr-8 -ml-2 sm:ml-0 pb-[2px] will-transform transition-transform duration-300 hover:-translate-y-2 focus:outline-none"
            >
              <img
                src="/images/hero-rabbit.png"
                alt="Fluffy rabbit peeking over the shelf"
                className="h-[115px] sm:h-[170px] lg:h-[205px] xl:h-[225px] w-auto object-contain object-bottom drop-shadow-[0_14px_20px_rgba(10,74,28,0.12)]"
              />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Bento Bar (Reference-Inspired, Full-Width Flush) */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-0 sm:px-4 lg:px-6 pb-0 sm:pb-3.5">
        <div className="grid grid-cols-1 overflow-hidden sm:rounded-[2rem] shadow-elevated md:grid-cols-3">
          {/* Left Bento Card: Mint Green — 98K+ Happy Clients */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="flex flex-col items-center justify-center bg-mint-300 px-6 py-6 sm:py-7 text-center text-forest-900"
          >
            <div className="flex items-center gap-3">
              <span className="text-[clamp(2.15rem,3.3vw,2.9rem)] font-extrabold tracking-[-0.04em] leading-none">
                98K+
              </span>
              <div className="flex items-center -space-x-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mint-50 text-xs font-extrabold text-forest-900 ring-2 ring-mint-300 shadow-sm">
                  AM
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-tangerine-500 text-xs font-extrabold text-white ring-2 ring-mint-300 shadow-sm">
                  NK
                </span>
                <button
                  type="button"
                  onClick={onOpenVideoReview}
                  aria-label="Join Supertails pet parent community"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-900 text-mint-50 ring-2 ring-mint-300 transition hover:scale-105 hover:bg-forest-800"
                >
                  <Plus className="h-4.5 w-4.5 h-[18px] w-[18px]" />
                </button>
              </div>
            </div>
            <p className="mt-2.5 max-w-[235px] text-[0.86rem] font-medium leading-snug text-forest-900/82">
              Happy Clients &amp; Their Pets Who Love Our Products
            </p>
          </motion.div>

          {/* Center Bento Card: Deep Forest Green — Primary CTA */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42 }}
            className="relative flex flex-col items-center justify-center bg-forest-900 px-6 py-7 text-center text-mint-50"
          >
            <h2 className="text-[clamp(1.25rem,1.8vw,1.5rem)] font-bold tracking-[-0.025em] leading-tight">
              Best Products
              <span className="block font-medium text-mint-200">for Your Pet</span>
            </h2>

            <MagneticButton
              onClick={onExploreProducts}
              className="group mt-4 inline-flex items-center gap-3 rounded-full bg-tangerine-500 pl-6 pr-2 py-1.5 text-[0.92rem] font-bold text-white shadow-orange transition-colors hover:bg-tangerine-600"
            >
              <span>Explore Products</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-tangerine-500 transition-transform duration-300 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </MagneticButton>
          </motion.div>

          {/* Right Bento Card: Mint Green — 4.6 ★ Rating */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.49 }}
            className="flex flex-col items-center justify-center bg-mint-300 px-6 py-6 sm:py-7 text-center text-forest-900"
          >
            <div className="flex items-center gap-2.5">
              <span className="text-[clamp(2.15rem,3.3vw,2.9rem)] font-extrabold tracking-[-0.04em] leading-none tabular-nums">
                4.6
              </span>
              <Star
                className="h-8 w-8 sm:h-9 sm:w-9 text-tangerine-500 drop-shadow-sm"
                fill="#FF6B1A"
                stroke="#FF6B1A"
              />
            </div>
            <p className="mt-2.5 max-w-[235px] text-[0.86rem] font-medium leading-snug text-forest-900/82">
              Based on Reviews from Verified Pet Parents Across India
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
