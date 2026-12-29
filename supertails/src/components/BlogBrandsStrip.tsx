import { motion } from 'framer-motion';
import { ArrowUpRight, Clock } from 'lucide-react';
import { BLOG_POSTS } from '../data/catalog';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

export function BlogBrandsStrip() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id="blog" className="bg-mint-50 py-20 sm:py-24">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-mint-300/65 px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-forest-900">
              Pet Care Journal
            </span>
            <h2 className="mt-3 text-[clamp(1.85rem,3.6vw,2.9rem)] font-extrabold tracking-[-0.035em] leading-[1.06] text-forest-900">
              Notes from vets &amp; curious keepers
            </h2>
          </div>
          <p className="text-sm font-semibold text-forest-900/60">
            Practical guides for dogs, cats, bunnies &amp; terrarium friends.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {BLOG_POSTS.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={reducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: reducedMotion ? 0 : idx * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-soft ring-1 ring-forest-900/8 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elevated"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-mint-100">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-mint-50/92 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-forest-900 backdrop-blur-md">
                  {post.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-3 text-xs font-semibold text-forest-900/50">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-extrabold tracking-[-0.02em] leading-snug text-forest-900 group-hover:text-tangerine-500 transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest-900/68">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1 text-xs font-extrabold text-forest-900 group-hover:text-tangerine-500">
                  Read Guide <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
