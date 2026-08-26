import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Jordan M.',
    role: 'Member · 1 year',
    quote: "I've never stuck with a gym this long. The coaches actually know my name and my goals. Down 18 lbs and feeling stronger than ever.",
    img: 'https://images.pexels.com/photos/4944958/pexels-photo-4944958.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Priya S.',
    role: 'Member · 8 months',
    quote: "The HIIT classes are addictive. Every session is different, the energy is unreal, and I finally look forward to working out.",
    img: 'https://images.pexels.com/photos/3760790/pexels-photo-3760790.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
  {
    name: 'Carlos D.',
    role: 'Member · 2 years',
    quote: "Iron Forge isn't a gym, it's a community. I came for the equipment and stayed for the people who push me to be better.",
    img: 'https://images.pexels.com/photos/4754006/pexels-photo-4754006.jpeg?auto=compress&cs=tinysrgb&w=200',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-28 lg:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow justify-center">Testimonials</span>
          <h2 className="mt-4 font-display text-4xl font-700 uppercase text-white sm:text-5xl">
            Real Stories. <span className="text-forge-500">Real Results.</span>
          </h2>
          <p className="mt-3 text-xs uppercase tracking-wider text-ink-300">Demo / sample content</p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card relative p-7"
            >
              <Quote className="h-9 w-9 text-forge-500/30" />
              <div className="mt-3 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-forge-500 text-forge-500" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-ink-100/80">"{t.quote}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <img src={t.img} alt={t.name} className="h-11 w-11 rounded-full object-cover" loading="lazy" />
                <div>
                  <p className="font-display text-sm font-600 uppercase text-white">{t.name}</p>
                  <p className="text-xs text-ink-300">{t.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
