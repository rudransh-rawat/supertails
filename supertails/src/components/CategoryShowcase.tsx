import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { PetCategory } from '../types';
import { CATEGORIES } from '../data/catalog';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

interface CategoryShowcaseProps {
  activeCategory: PetCategory;
  onSelectCategory: (category: Exclude<PetCategory, 'all'>) => void;
}

export function CategoryShowcase({
  activeCategory,
  onSelectCategory,
}: CategoryShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      if (!track) return;

      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 120);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getScrollAmount() + 260}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            setProgress(self.progress);
            const idx = Math.min(
              CATEGORIES.length - 1,
              Math.floor(self.progress * CATEGORIES.length)
            );
            setActiveIndex(idx);
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      id="categories"
      ref={sectionRef}
      className="relative overflow-hidden bg-mint-50 py-16 lg:pt-24 lg:pb-8 lg:min-h-screen lg:flex lg:flex-col lg:justify-center"
    >
      {/* Top Header */}
      <div className="mx-auto w-full max-w-[1380px] px-4 sm:px-8 lg:px-10 mb-8 lg:mb-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-300/60 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-forest-900">
              <Sparkles className="h-3.5 w-3.5 text-tangerine-500" />
              Shop by Pet
            </span>
            <h2 className="mt-2.5 text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold tracking-[-0.035em] leading-[1.03] text-forest-900">
              Tailored worlds for{' '}
              <span className="text-tangerine-500">every companion</span>
            </h2>
          </div>

          {/* Progress indicators */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2">
              {CATEGORIES.map((cat, idx) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                    activeIndex === idx || activeCategory === cat.id
                      ? 'bg-forest-900 text-mint-50 shadow-sm'
                      : 'bg-white/80 text-forest-900/65 ring-1 ring-forest-900/10 hover:text-forest-900'
                  }`}
                >
                  <span>0{idx + 1}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
            <div className="h-1.5 w-28 overflow-hidden rounded-full bg-mint-200">
              <div
                className="h-full rounded-full bg-tangerine-500 transition-transform duration-150 origin-left"
                style={{ transform: `scaleX(${Math.max(0.18, progress)})` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Track (Pinned on Desktop, Snap Scroll on Mobile/Tablet) */}
      <div className="w-full overflow-x-auto lg:overflow-visible no-scrollbar px-4 sm:px-8 lg:px-0">
        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-7 lg:pl-[max(2.5rem,calc((100vw-1380px)/2+2.5rem))] lg:pr-24 snap-x snap-mandatory lg:snap-none will-transform"
        >
          {CATEGORIES.map((cat, idx) => {
            const isSelected = activeCategory === cat.id;
            return (
              <article
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCategory(cat.id);
                  }
                }}
                className={`group relative flex w-[84vw] max-w-[440px] sm:w-[420px] lg:w-[430px] xl:w-[465px] shrink-0 snap-center cursor-pointer flex-col overflow-hidden rounded-[2.2rem] bg-white shadow-soft ring-1 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elevated ${
                  isSelected
                    ? 'ring-2 ring-tangerine-500'
                    : 'ring-forest-900/10'
                }`}
              >
                {/* Image block */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-mint-100">
                  <img
                    src={cat.image}
                    alt={`${cat.label} curated pet supplies`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/35 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-mint-50/92 px-3.5 py-1.5 text-xs font-extrabold text-forest-900 shadow-sm backdrop-blur-md">
                    <span className="text-tangerine-500">0{idx + 1}</span>
                    {cat.itemCount} curated picks
                  </span>
                </div>

                {/* Content block */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-tangerine-500">
                      {cat.tagline}
                    </p>
                    <h3 className="mt-1.5 text-3xl font-extrabold tracking-[-0.03em] text-forest-900">
                      {cat.label}
                    </h3>
                    <p className="mt-2.5 text-[0.94rem] leading-relaxed text-forest-900/72">
                      {cat.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {cat.pillItems.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-full bg-mint-50 px-3 py-1 text-xs font-semibold text-forest-900/80 ring-1 ring-forest-900/10"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-forest-900/8 pt-4">
                    <span className="text-sm font-extrabold text-forest-900 group-hover:text-tangerine-500 transition-colors">
                      Filter {cat.label} Collection
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-900 text-white transition-all duration-300 group-hover:bg-tangerine-500 group-hover:translate-x-1">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Scroll hint on desktop */}
      <div className="hidden lg:flex mx-auto mt-8 w-full max-w-[1380px] items-center justify-between px-10 text-xs font-semibold text-forest-900/50">
        <span>Scroll vertically to glide across Dogs → Cats → Rabbits → Snails</span>
        <span>Click any card to filter products below ↓</span>
      </div>
    </section>
  );
}
