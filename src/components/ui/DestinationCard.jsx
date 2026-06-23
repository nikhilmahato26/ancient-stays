import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star, ArrowRight, Clock } from 'lucide-react';
import { fadeUp } from '../../utils/motion';
import { formatINR } from '../../utils/format';

// Reference-style destination card: image with floating rating + body.
export default function DestinationCard({ d }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8 }}
      className="card-soft group flex h-full flex-col overflow-hidden"
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={d.image}
          alt={d.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-forest-700 backdrop-blur-md">
          {d.tag}
        </span>
        <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-charcoal/70 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
          <Star className="h-3 w-3 fill-sage text-sage" /> {d.rating}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-semibold text-charcoal">
            {d.name}
          </h3>
          <span className="flex items-center gap-1 text-xs text-charcoal-muted">
            <MapPin className="h-3.5 w-3.5 text-forest-600" /> {d.region}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
          {d.description}
        </p>

        <div className="mt-3 flex items-center gap-1 text-xs font-medium text-charcoal-muted">
          <Clock className="h-3.5 w-3.5 text-forest-600" /> {d.nights}
        </div>

        <div className="mt-auto flex items-center justify-between pt-5">
          <div>
            <span className="text-xs text-charcoal-muted">Starting from</span>
            <div className="font-display text-lg font-semibold text-forest-700">
              {formatINR(d.price)}
              <span className="text-xs font-normal text-charcoal-muted">/person</span>
            </div>
          </div>
          <Link
            to="/destinations"
            className="inline-flex items-center gap-1 rounded-full bg-forest-50 px-4 py-2 text-xs font-semibold text-forest-700 transition-all hover:bg-forest-600 hover:text-white"
          >
            Explore <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
