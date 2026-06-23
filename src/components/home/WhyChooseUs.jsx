import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { fadeUp, scaleIn, stagger, viewport } from '../../utils/motion';
import { WHY_CHOOSE } from '../../data/content';

export default function WhyChooseUs() {
  return (
    <section className="section-pad">
      <div className="container-px grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left: editorial image stack */}
        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="relative"
        >
          <motion.span variants={fadeUp} className="eyebrow">
            Why Ancient Stays
          </motion.span>
          <motion.h2 variants={fadeUp} className="heading-lg mt-5 max-w-md text-balance">
            Premium hospitality, planned by people who truly care
          </motion.h2>
          <motion.p variants={fadeUp} className="lead mt-5 max-w-md">
            We obsess over the small things so your holiday feels effortless —
            from the first search to the last goodbye.
          </motion.p>

          <motion.div variants={scaleIn} className="relative mt-8 hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=700&q=80"
              alt="Plantation resort in Kerala"
              className="h-72 w-full rounded-4xl object-cover shadow-card"
            />
            <div className="absolute -bottom-6 -right-4 w-48 rounded-3xl bg-forest-deep p-5 text-white shadow-lift">
              <div className="font-display text-3xl font-semibold">12+ yrs</div>
              <p className="text-xs text-white/75">of crafting Kerala journeys</p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8">
            <Link to="/about" className="btn-primary">
              More About Us
            </Link>
          </motion.div>
        </motion.div>

        {/* Right: feature grid */}
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="grid gap-4 sm:grid-cols-2"
        >
          {WHY_CHOOSE.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-charcoal/5 bg-white p-6 transition-shadow hover:shadow-card"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-50 text-forest-600">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                {text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
