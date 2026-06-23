import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { fadeUp, stagger, viewport } from '../../utils/motion';
import { SITE } from '../../data/site';
import { DESTINATIONS } from '../../data/destinations';

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();
  const [sent, setSent] = useState(false);

  const onSubmit = async () => {
    // Simulated submit — wire to an API / WhatsApp / email service as needed.
    await new Promise((r) => setTimeout(r, 900));
    setSent(true);
    reset();
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="section-pad">
      <div className="container-px">
        <div className="overflow-hidden rounded-5xl bg-charcoal shadow-lift lg:grid lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left: contact info */}
          <motion.div
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="relative overflow-hidden bg-forest-deep p-8 text-white sm:p-12"
          >
            <div className="pointer-events-none absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-forest-500/30 blur-3xl" />
            <motion.span variants={fadeUp} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em]">
              Plan with us
            </motion.span>
            <motion.h2 variants={fadeUp} className="mt-6 font-display text-3xl font-semibold sm:text-4xl">
              Let's plan your holiday
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-4 max-w-sm text-white/75">
              Tell us your dates and dreams — a travel designer will craft a
              tailored Kerala escape and reply within hours.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 space-y-5">
              <InfoRow Icon={Phone} label="Call us" value={SITE.phone} href={SITE.phoneHref} />
              <InfoRow Icon={Mail} label="Email us" value={SITE.email} href={SITE.emailHref} />
              <InfoRow Icon={MapPin} label="Find us" value={SITE.location} />
            </motion.div>

            <motion.a
              variants={fadeUp}
              href={SITE.whatsapp}
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-forest-700 transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
            </motion.a>
          </motion.div>

          {/* Right: booking form */}
          <div className="bg-ivory p-8 sm:p-12">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col items-center justify-center py-16 text-center"
              >
                <CheckCircle2 className="h-16 w-16 text-forest-600" />
                <h3 className="mt-5 font-display text-2xl font-semibold text-charcoal">
                  Thank you!
                </h3>
                <p className="mt-2 max-w-xs text-charcoal-muted">
                  Your request is in. Our team will reach out shortly to plan
                  your perfect Kerala escape.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <h3 className="font-display text-2xl font-semibold text-charcoal">
                  Booking form
                </h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Input
                    label="Name"
                    placeholder="Your full name"
                    error={errors.name}
                    {...register('name', { required: 'Name is required' })}
                  />
                  <Input
                    label="Phone"
                    type="tel"
                    placeholder="Mobile number"
                    error={errors.phone}
                    {...register('phone', {
                      required: 'Phone is required',
                      pattern: { value: /^[0-9+\s-]{8,15}$/, message: 'Enter a valid number' },
                    })}
                  />
                </div>
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@email.com"
                  error={errors.email}
                  {...register('email', {
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
                  })}
                />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Destination" error={errors.destination}>
                    <select
                      {...register('destination', { required: 'Pick a destination' })}
                      className="form-input w-full"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Choose destination
                      </option>
                      {DESTINATIONS.map((d) => (
                        <option key={d.id} value={d.name}>
                          {d.name}, {d.region}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Input
                    label="Travel Date"
                    type="date"
                    error={errors.date}
                    {...register('date', { required: 'Select a date' })}
                  />
                </div>
                <Field label="Message" error={errors.message}>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your dream trip…"
                    {...register('message')}
                    className="form-input w-full resize-none"
                  />
                </Field>

                <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
                  {isSubmitting ? 'Sending…' : (
                    <>
                      Plan My Holiday <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({ Icon, label, value, href }) {
  const content = (
    <div className="flex items-center gap-4">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/15">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs uppercase tracking-wider text-white/60">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
  return (
    <motion.div variants={fadeUp}>
      {href ? <a href={href} className="block transition-opacity hover:opacity-80">{content}</a> : content}
    </motion.div>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-charcoal">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-red-500">{error.message}</span>}
    </label>
  );
}

import { forwardRef } from 'react';
const Input = forwardRef(function Input({ label, error, ...props }, ref) {
  return (
    <Field label={label} error={error}>
      <input ref={ref} {...props} className="form-input w-full" />
    </Field>
  );
});
