import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fadeUp, stagger, viewport } from '../../utils/motion';
import { OFFERS } from '../../data/content';

export default function ExclusiveOffers() {
  return (
    <section className="pb-20 md:pb-28">
      <div className="container-px">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mb-8 flex items-end justify-between"
        >
          <h2 className="heading-lg">Exclusive deals just for you!</h2>
          <Link
            to="/packages"
            className="hidden items-center gap-1 text-sm font-semibold text-forest-700 hover:gap-2 sm:inline-flex"
          >
            See All <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <motion.div
          variants={stagger(0.14)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid gap-5 md:grid-cols-2"
        >
          {OFFERS.map((offer) => (
            <motion.article
              key={offer.id}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group relative h-64 overflow-hidden rounded-4xl shadow-card sm:h-72"
            >
              <img
                src={offer.image}
                alt={offer.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center p-8 sm:p-10">
                <span className="w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                  {offer.note}
                </span>
                <h3 className="mt-3 max-w-[14ch] font-display text-2xl font-semibold text-white sm:text-3xl">
                  {offer.title}
                </h3>
                <div className="mt-3 font-display text-4xl font-bold text-sage-light sm:text-5xl">
                  {offer.discount}
                </div>
                <Link
                  to="/packages"
                  className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-charcoal transition-transform group-hover:translate-x-1"
                >
                  Grab Deal <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
