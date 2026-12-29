import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, Star } from 'lucide-react';
import type { VideoReview } from '../types';
import { VIDEO_REVIEWS } from '../data/catalog';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

interface ReviewsCarouselProps {
  onPlayVideo: (review: VideoReview) => void;
}

export function ReviewsCarousel({ onPlayVideo }: ReviewsCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const slide = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === 'right' ? 360 : -360,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="reviews"
      className="relative bg-white py-20 sm:py-24 lg:py-28 rounded-t-[2.75rem] sm:rounded-t-[3.5rem]"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-tangerine-500/12 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-tangerine-600">
              Community Reels
            </span>
            <h2 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-extrabold tracking-[-0.035em] leading-[1.05] text-forest-900">
              Real paws, hops &amp; shells in action
            </h2>
          </div>

          <div className="flex items-center gap-2.5 lg:hidden">
            <button
              type="button"
              onClick={() => slide('left')}
              aria-label="Scroll reviews left"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-mint-50 text-forest-900 ring-1 ring-forest-900/10 transition hover:bg-forest-900 hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => slide('right')}
              aria-label="Scroll reviews right"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-900 text-mint-50 transition hover:bg-tangerine-500"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Snap-Scrolling Reel Gallery (4-col symmetrical grid on desktop) */}
        <div
          ref={scrollRef}
          className="mt-10 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0"
        >
          {VIDEO_REVIEWS.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={reducedMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: reducedMotion ? 0 : idx * 0.08 }}
              className="group relative flex w-[80vw] max-w-[330px] sm:w-[320px] lg:w-auto lg:max-w-none shrink-0 snap-start flex-col overflow-hidden rounded-[2rem] bg-mint-50 ring-1 ring-forest-900/8 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elevated"
            >
              <button
                type="button"
                onClick={() => onPlayVideo(review)}
                className="relative aspect-[3/3.7] w-full overflow-hidden text-left focus:outline-none"
                aria-label={`Play review by ${review.ownerName}`}
              >
                <img
                  src={review.thumbnail}
                  alt={`${review.petName} the ${review.petType}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-forest-950/15 to-transparent" />

                {/* Top pill */}
                <div className="absolute left-4 top-4 right-4 flex items-center justify-between">
                  <span className="rounded-full bg-mint-50/92 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-forest-900 backdrop-blur-md">
                    {review.petType}
                  </span>
                  <span className="rounded-full bg-forest-950/65 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md tabular-nums">
                    {review.duration}
                  </span>
                </div>

                {/* Center play button */}
                <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-mint-50/95 text-forest-900 shadow-lg ring-4 ring-white/30 transition-all duration-300 group-hover:scale-110 group-hover:bg-tangerine-500 group-hover:text-white">
                  <Play className="h-6 w-6 fill-current ml-0.5" />
                </span>

                {/* Bottom info overlay */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-0.5 mb-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 text-tangerine-400"
                        fill="#FF8542"
                      />
                    ))}
                    <span className="ml-1.5 text-[11px] font-semibold text-white/80">
                      {review.views} views
                    </span>
                  </div>
                  <p className="text-base font-extrabold leading-tight">
                    {review.title}
                  </p>
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <p className="text-[0.86rem] leading-relaxed text-forest-900/78">
                  “{review.quote}”
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-forest-900/8 pt-3">
                  <div>
                    <p className="text-sm font-extrabold text-forest-900">
                      {review.ownerName} &amp; {review.petName}
                    </p>
                    <p className="text-xs font-medium text-forest-900/50">
                      {review.handle}
                    </p>
                  </div>
                  <span className="rounded-full bg-mint-300/60 px-2.5 py-1 text-[10px] font-extrabold text-forest-900">
                    Verified
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
