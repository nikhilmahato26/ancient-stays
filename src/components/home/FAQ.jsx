import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { fadeUp, stagger, viewport } from '../../utils/motion';
import { FAQS } from '../../data/content';

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section-pad bg-beige/40">
      <div className="container-px grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="Good to know"
          title="Frequently asked questions"
          lead="Everything you need to know before you book. Still curious? Our team is one message away."
        />

        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="space-y-3"
        >
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={faq.q}
                variants={fadeUp}
                className={`overflow-hidden rounded-3xl border transition-colors ${
                  isOpen
                    ? 'border-forest-200 bg-white shadow-card'
                    : 'border-charcoal/5 bg-white'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                >
                  <span className="font-display text-lg font-semibold text-charcoal">
                    {faq.q}
                  </span>
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                      isOpen ? 'rotate-45 bg-forest-600 text-white' : 'bg-forest-50 text-forest-600'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-5 pb-6 text-sm leading-relaxed text-charcoal-muted sm:px-6">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
