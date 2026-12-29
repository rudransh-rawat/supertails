import { motion } from 'framer-motion';
import { Leaf, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import { PARTNER_BRANDS, TRUST_FEATURES } from '../data/catalog';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

const ICON_MAP = {
  truck: Truck,
  shield: ShieldCheck,
  leaf: Leaf,
  rotate: RotateCcw,
};

export function TrustSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="delivery"
      className="relative bg-mint-50 py-20 sm:py-24 lg:py-28 bg-mint-dots"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-mint-300/70 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-forest-900">
            Delivery &amp; Promise
          </span>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3.25rem)] font-extrabold tracking-[-0.035em] leading-[1.05] text-forest-900">
            Why 98,000+ pet parents trust{' '}
            <span className="text-tangerine-500">Supertails</span>
          </h2>
          <p className="mt-3 text-[0.98rem] leading-relaxed text-forest-900/72">
            Thoughtfully sourced gear, lightning dispatch, and easy UPI, card, or COD checkout — whether your buddy barks, purrs, hops, or glides.
          </p>
        </div>

        {/* 4 Trust Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_FEATURES.map((feature, idx) => {
            const Icon = ICON_MAP[feature.icon];
            const isHighlighted = idx === 1;
            return (
              <motion.div
                key={feature.id}
                initial={reducedMotion ? false : { opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: reducedMotion ? 0 : idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group flex flex-col justify-between rounded-[2rem] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elevated ${
                  isHighlighted
                    ? 'bg-forest-900 text-mint-50 shadow-soft'
                    : 'bg-white text-forest-900 shadow-soft ring-1 ring-forest-900/8'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${
                        isHighlighted
                          ? 'bg-tangerine-500 text-white'
                          : 'bg-mint-300/70 text-forest-900'
                      }`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={2.2} />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${
                        isHighlighted
                          ? 'bg-mint-300/20 text-mint-300'
                          : 'bg-mint-50 text-forest-900/75 ring-1 ring-forest-900/8'
                      }`}
                    >
                      {feature.stat}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-extrabold tracking-[-0.02em]">
                    {feature.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isHighlighted ? 'text-mint-100/80' : 'text-forest-900/68'
                    }`}
                  >
                    {feature.description}
                  </p>
                </div>

                <div
                  className={`mt-6 h-1 w-12 rounded-full transition-all duration-300 group-hover:w-20 ${
                    isHighlighted ? 'bg-tangerine-500' : 'bg-mint-300'
                  }`}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Partner Brands Strip */}
        <div
          id="brands"
          className="mt-16 overflow-hidden rounded-[2rem] bg-white/90 py-6 shadow-sm ring-1 ring-forest-900/8"
        >
          <p className="mb-4 text-center text-[11px] font-extrabold uppercase tracking-[0.18em] text-forest-900/45">
            Curated Independent Brands We Stock
          </p>
          <div className="relative flex overflow-hidden">
            <div className="flex shrink-0 items-center gap-10 animate-marquee pr-10">
              {[...PARTNER_BRANDS, ...PARTNER_BRANDS].map((brand, i) => (
                <span
                  key={`${brand}-${i}`}
                  className="inline-flex items-center gap-3 text-xl font-extrabold tracking-[-0.03em] text-forest-900/70 whitespace-nowrap hover:text-tangerine-500 transition-colors"
                >
                  <span className="h-2 w-2 rounded-full bg-tangerine-500/80" />
                  {brand}
                </span>
              ))}
            </div>
            <div
              className="flex shrink-0 items-center gap-10 animate-marquee pr-10"
              aria-hidden="true"
            >
              {[...PARTNER_BRANDS, ...PARTNER_BRANDS].map((brand, i) => (
                <span
                  key={`${brand}-dup-${i}`}
                  className="inline-flex items-center gap-3 text-xl font-extrabold tracking-[-0.03em] text-forest-900/70 whitespace-nowrap"
                >
                  <span className="h-2 w-2 rounded-full bg-tangerine-500/80" />
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
