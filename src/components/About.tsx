import { motion } from 'framer-motion';
import { Users, Dumbbell, CalendarDays } from 'lucide-react';

const stats = [
  { icon: Users, value: '500+', label: 'Sample Members' },
  { icon: Dumbbell, value: '10+', label: 'Sample Trainers' },
  { icon: CalendarDays, value: '20+', label: 'Weekly Classes' },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28 lg:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://images.pexels.com/photos/949132/pexels-photo-949132.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Iron Forge gym floor"
              className="aspect-[4/5] w-full object-cover sm:aspect-[5/4]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 to-transparent" />
          </div>
          <div className="glass absolute -bottom-6 -right-4 hidden rounded-2xl p-5 sm:block lg:-right-6">
            <p className="font-display text-3xl font-700 text-forge-500">10 yrs</p>
            <p className="text-xs uppercase tracking-wider text-ink-200">Forging athletes</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow mb-4">About Iron Forge</span>
          <h2 className="font-display text-4xl font-700 uppercase leading-tight text-white sm:text-5xl">
            More Than a Gym. <span className="text-forge-500">A Community.</span>
          </h2>
          <p className="mt-5 text-base text-ink-100/75 sm:text-lg">
            Iron Forge Fitness is a premium training destination built for people who refuse to settle.
            From first-timers to seasoned athletes, our coaches, equipment, and culture push you to show up,
            level up, and stay consistent — surrounded by a community that trains just as hard as you do.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="card p-5 text-center sm:text-left">
                <s.icon className="mx-auto h-6 w-6 text-forge-500 sm:mx-0" />
                <p className="mt-3 font-display text-3xl font-700 text-white sm:text-4xl">{s.value}</p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-ink-200 sm:text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
