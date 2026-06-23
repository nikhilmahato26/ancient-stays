import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function SpecialBanner() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  // Parallax: image drifts slower than scroll.
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section ref={ref} className="relative h-[460px] overflow-hidden md:h-[540px]">
      <motion.img
        style={{ y }}
        src="https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1920&q=80"
        alt="Kerala backwaters at dusk"
        className="absolute inset-0 h-[130%] w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/55 to-charcoal/25" />

      <div className="container-px relative flex h-full items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-white"
        >
          <span className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur-md">
            Special Prices
          </span>
          <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
            Discover special prices for Kerala's most beautiful destinations
          </h2>
          <div className="mt-6 font-display text-5xl font-bold text-sage-light sm:text-6xl">
            UP TO 45% OFF
          </div>
          <Link to="/packages" className="btn-primary mt-8">
            Explore Now <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
