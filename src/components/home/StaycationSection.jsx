import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/navigation';
import SectionHeading from '../ui/SectionHeading';
import { STAYCATIONS } from '../../data/packages';

export default function StaycationSection() {
  return (
    <section id="staycations" className="section-pad">
      <div className="container-px">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Stay your way"
            title="The Staycation Collection"
            className="flex-1"
          />
          <div className="hidden gap-2 sm:flex">
            <button
              className="stay-prev grid h-12 w-12 place-items-center rounded-full border border-charcoal/10 text-charcoal transition-colors hover:border-forest-400 hover:text-forest-700"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              className="stay-next grid h-12 w-12 place-items-center rounded-full border border-charcoal/10 text-charcoal transition-colors hover:border-forest-400 hover:text-forest-700"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10"
        >
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{ prevEl: '.stay-prev', nextEl: '.stay-next' }}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            spaceBetween={20}
            slidesPerView={1.15}
            breakpoints={{
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3.2 },
            }}
            className="!overflow-visible"
          >
            {STAYCATIONS.map((s) => (
              <SwiperSlide key={s.id}>
                <article className="group relative h-80 overflow-hidden rounded-4xl shadow-card">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {s.title}
                      </h3>
                      <p className="text-sm text-white/75">{s.sub}</p>
                    </div>
                    <span className="grid h-11 w-11 shrink-0 translate-y-2 place-items-center rounded-full bg-white/90 text-forest-700 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
