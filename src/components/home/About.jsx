import { motion } from 'framer-motion';
import { fadeUp, stagger, viewport } from '../../utils/motion';
import { ABOUT_GALLERY } from '../../data/content';

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="container-px">
        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.span variants={fadeUp} className="eyebrow">
            Who we are?
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="mt-6 font-display text-3xl font-medium leading-[1.18] text-charcoal text-balance sm:text-[2.6rem] lg:text-[3rem]"
          >
            Crafting meaningful travel experiences{' '}
            <span className="text-charcoal-muted/70">
              through Kerala's most beautiful destinations — premium resorts,
              boutique stays and personalized journeys
            </span>{' '}
            built around you.
          </motion.h2>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex items-center justify-center gap-3"
          >
            {ABOUT_GALLERY.map((src, i) => (
              <motion.img
                key={src}
                src={src}
                alt="Kerala travel moment"
                whileHover={{ y: -6 }}
                className={`rounded-2xl object-cover shadow-card ${
                  i === 1 ? 'h-24 w-32 sm:h-28 sm:w-40' : 'h-20 w-28 sm:h-24 sm:w-36'
                }`}
              />
            ))}
          </motion.div>

          <motion.p variants={fadeUp} className="lead mx-auto mt-8 max-w-2xl">
            We are a curated travel and staycation brand helping travelers
            discover Kerala through premium resorts, boutique stays, family
            holidays and personalized experiences. From the first search to the
            last goodbye, we take care of the details so your trip feels
            effortless and personal.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
