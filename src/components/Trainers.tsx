import { motion } from 'framer-motion';
import { Instagram, Twitter, Facebook, Linkedin } from 'lucide-react';

const trainers = [
  {
    name: 'Marcus Steele',
    specialty: 'Strength & Powerlifting',
    bio: 'Former national powerlifter with 12 years coaching raw strength and technique.',
    img: 'https://images.pexels.com/photos/23414745/pexels-photo-23414745.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Elena Cruz',
    specialty: 'HIIT & Conditioning',
    bio: 'CrossFit regional athlete turned coach, specializing in metabolic conditioning.',
    img: 'https://images.pexels.com/photos/31245340/pexels-photo-31245340.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Diego Ramirez',
    specialty: 'Body Transformation',
    bio: 'Helped 200+ clients reshape their bodies through guided 12-week programs.',
    img: 'https://images.pexels.com/photos/21633393/pexels-photo-21633393.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Ava Lin',
    specialty: 'Yoga & Mobility',
    bio: 'RYT-500 instructor blending mobility, breathwork, and recovery science.',
    img: 'https://images.pexels.com/photos/20649585/pexels-photo-20649585.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

const socials = [Instagram, Twitter, Facebook, Linkedin];

export default function Trainers() {
  return (
    <section id="trainers" className="relative py-24 sm:py-28 lg:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow justify-center">Meet The Team</span>
          <h2 className="mt-4 font-display text-4xl font-700 uppercase text-white sm:text-5xl">
            Coaches Who <span className="text-forge-500">Lead By Example</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="group overflow-hidden rounded-3xl card"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={t.img}
                  alt={t.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />
                <div className="absolute bottom-3 left-3 flex gap-2">
                  {socials.map((S, si) => (
                    <span key={si} className="grid h-8 w-8 place-items-center rounded-full bg-ink-900/70 text-ink-100 backdrop-blur transition-colors hover:bg-forge-500 hover:text-white">
                      <S className="h-4 w-4" />
                    </span>
                  ))}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-600 uppercase text-white">{t.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-forge-500">{t.specialty}</p>
                <p className="mt-3 text-sm text-ink-100/70">{t.bio}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
