import { motion } from 'framer-motion';
import { Star, Play, Quote } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { fadeUp, stagger, viewport, scaleIn } from '../../utils/motion';
import { TESTIMONIALS } from '../../data/content';

export default function Testimonials() {
  const [featured, ...rest] = TESTIMONIALS;

  return (
    <section className="section-pad bg-forest-deep relative overflow-hidden">
      <div className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-forest-500/20 blur-3xl" />
      <div className="container-px relative">
        <SectionHeading
          eyebrow="What our customers say"
          title="Trusted by travelers across the world"
          align="center"
          className="[&_.eyebrow]:border-white/20 [&_.eyebrow]:bg-white/10 [&_.eyebrow]:text-white [&_h2]:text-white"
        />

        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_1fr]"
        >
          {/* Featured video-style review */}
          <motion.article
            variants={scaleIn}
            className="relative overflow-hidden rounded-4xl shadow-lift"
          >
            <img
              src={featured.video}
              alt={featured.name}
              className="h-full min-h-[360px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-charcoal/10" />
            <button
              aria-label="Play review"
              className="absolute left-8 top-8 grid h-16 w-16 place-items-center rounded-full bg-white/90 text-forest-700 transition-transform hover:scale-105"
            >
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-white/40" />
              <Play className="h-6 w-6 translate-x-0.5 fill-current" />
            </button>
            <div className="absolute inset-x-0 bottom-0 p-8">
              <div className="mb-3 flex gap-1 text-sage">
                {Array.from({ length: featured.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="max-w-lg font-display text-xl font-medium leading-relaxed text-white">
                “{featured.quote}”
              </p>
              <div className="mt-4 flex items-center gap-3">
                <img
                  src={featured.avatar}
                  alt={featured.name}
                  className="h-11 w-11 rounded-full border-2 border-white object-cover"
                />
                <div>
                  <p className="font-semibold text-white">{featured.name}</p>
                  <p className="text-sm text-white/70">{featured.place}</p>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Glass review cards */}
          <div className="flex flex-col gap-6">
            {rest.map((t) => (
              <motion.article
                key={t.id}
                variants={fadeUp}
                className="flex-1 rounded-4xl border border-white/15 bg-white/10 p-7 backdrop-blur-xl"
              >
                <Quote className="h-8 w-8 text-sage" />
                <p className="mt-4 leading-relaxed text-white/85">{t.quote}</p>
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="h-11 w-11 rounded-full border-2 border-white/40 object-cover"
                    />
                    <div>
                      <p className="font-semibold text-white">{t.name}</p>
                      <p className="text-sm text-white/65">{t.place}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5 text-sage">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
