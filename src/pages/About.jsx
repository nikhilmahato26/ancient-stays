import { motion } from 'framer-motion';
import PageHeader from '../components/ui/PageHeader';
import Stats from '../components/home/Stats';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import ContactForm from '../components/home/ContactForm';
import { fadeUp, stagger, viewport, scaleIn } from '../utils/motion';

const VALUES = [
  {
    title: 'Rooted in Kerala',
    text: 'We are locals first — every recommendation comes from a place we love and know intimately.',
  },
  {
    title: 'Sustainable by design',
    text: 'We partner with eco-conscious stays that give back to the land and the communities around them.',
  },
  {
    title: 'People over transactions',
    text: 'No call centres, no scripts. Real travel designers who treat your trip like their own.',
  },
];

export default function About() {
  return (
    <>
      <PageHeader
        crumb="About"
        title="A team committed to enhancing every journey"
        subtitle="We're a group of travel professionals, local guides and experience designers crafting journeys that matter."
        image="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="section-pad">
        <div className="container-px grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <motion.span variants={fadeUp} className="eyebrow">
              Our story
            </motion.span>
            <motion.h2 variants={fadeUp} className="heading-lg mt-5 text-balance">
              From the first search to the last goodbye
            </motion.h2>
            <motion.p variants={fadeUp} className="lead mt-5">
              Ancient Stays began with a simple belief — that travel should feel
              effortless, personal and deeply restorative. We are a curated
              travel and staycation brand helping travelers discover Kerala's
              most beautiful destinations through premium resorts, boutique
              stays, family holidays and personalized experiences.
            </motion.p>
            <motion.p variants={fadeUp} className="lead mt-4">
              We take care of the details so your trip feels effortless and
              personal — because the best memories are made when you can simply
              escape, relax and reconnect.
            </motion.p>
          </motion.div>

          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80"
              alt="Vagamon hills, Kerala"
              className="h-[460px] w-full rounded-5xl object-cover shadow-card"
            />
            <div className="absolute -left-5 bottom-8 w-44 rounded-3xl bg-white p-5 shadow-lift">
              <div className="font-display text-3xl font-semibold text-forest-700">100%</div>
              <p className="text-xs text-charcoal-muted">Customer satisfaction</p>
            </div>
          </motion.div>
        </div>
      </section>

      <Stats />

      <section className="section-pad bg-beige/40">
        <div className="container-px">
          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="grid gap-6 md:grid-cols-3"
          >
            {VALUES.map((v) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                className="rounded-4xl bg-white p-8 shadow-soft ring-1 ring-charcoal/5"
              >
                <h3 className="font-display text-xl font-semibold text-charcoal">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                  {v.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <WhyChooseUs />
      <Testimonials />
      <ContactForm />
    </>
  );
}
