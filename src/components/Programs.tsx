import { motion } from 'framer-motion';
import { Dumbbell, User, Activity, Flame, Flower2, TrendingUp, ArrowUpRight } from 'lucide-react';

const programs = [
  { icon: Dumbbell, title: 'Strength Training', desc: 'Build raw power with progressive overload and compound lifts.', tag: 'All levels' },
  { icon: User, title: 'Personal Training', desc: '1-on-1 coaching tailored to your body, goals, and schedule.', tag: 'Custom' },
  { icon: Activity, title: 'Functional Fitness', desc: 'Move better in real life with mobility-driven conditioning.', tag: 'Daily' },
  { icon: Flame, title: 'HIIT Training', desc: 'Max calorie burn in minimum time with high-intensity intervals.', tag: '45 min' },
  { icon: Flower2, title: 'Yoga & Mobility', desc: 'Recover faster and stay injury-free with guided flow sessions.', tag: 'Recovery' },
  { icon: TrendingUp, title: 'Body Transformation', desc: 'A 12-week guided program to completely reshape your physique.', tag: '12 weeks' },
];

export default function Programs() {
  return (
    <section id="programs" className="relative py-24 sm:py-28 lg:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow justify-center">Training Programs</span>
          <h2 className="mt-4 font-display text-4xl font-700 uppercase text-white sm:text-5xl">
            Programs Built For <span className="text-forge-500">Results</span>
          </h2>
          <p className="mt-4 text-ink-100/70">
            Whatever your goal, there's a structured path here — designed by coaches who've done it themselves.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group card relative overflow-hidden p-7 transition-all duration-300 hover:-translate-y-1 hover:border-forge-500/40"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-forge-500/10 blur-2xl transition-opacity group-hover:bg-forge-500/20" />
              <div className="relative flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink-600 text-forge-500 transition-colors group-hover:bg-forge-500 group-hover:text-white">
                  <p.icon className="h-6 w-6" />
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-wider text-ink-200">
                  {p.tag}
                </span>
              </div>
              <h3 className="relative mt-6 font-display text-2xl font-600 uppercase text-white">{p.title}</h3>
              <p className="relative mt-3 text-sm text-ink-100/70">{p.desc}</p>
              <a
                href="#free-trial"
                className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide text-forge-400 transition-colors hover:text-forge-300"
              >
                Try it free <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
