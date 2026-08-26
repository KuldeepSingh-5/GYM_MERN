import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '$29',
    period: '/mo',
    desc: 'Perfect for finding your rhythm.',
    features: ['Gym access', 'Basic classes', 'Locker room access', 'Mobile check-in'],
    popular: false,
  },
  {
    name: 'Pro',
    price: '$59',
    period: '/mo',
    desc: 'Our most popular membership.',
    features: ['Full gym access', 'Group classes', 'Fitness assessment', 'Guest passes (2/mo)', 'Recovery zone'],
    popular: true,
  },
  {
    name: 'Elite',
    price: '$99',
    period: '/mo',
    desc: 'For those who want it all.',
    features: ['Full access', 'Personal training (4/mo)', 'Premium support', 'Nutrition coaching', 'Unlimited classes'],
    popular: false,
  },
];

export default function Memberships() {
  return (
    <section id="memberships" className="relative py-24 sm:py-28 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.06),transparent_60%)]" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow justify-center">Memberships</span>
          <h2 className="mt-4 font-display text-4xl font-700 uppercase text-white sm:text-5xl">
            Choose Your <span className="text-forge-500">Plan</span>
          </h2>
          <p className="mt-4 text-ink-100/70">No hidden fees. Cancel anytime. Sample pricing shown for demo purposes.</p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative flex flex-col rounded-3xl p-8 ${
                p.popular
                  ? 'bg-gradient-to-b from-forge-500/15 to-ink-700/40 border-2 border-forge-500/50 lg:-translate-y-4'
                  : 'card'
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-forge-500 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white shadow-lg shadow-forge-500/30">
                  <Star className="h-3 w-3 fill-current" /> Most Popular
                </span>
              )}
              <h3 className="font-display text-2xl font-700 uppercase text-white">{p.name}</h3>
              <p className="mt-1 text-sm text-ink-100/60">{p.desc}</p>
              <div className="mt-6 flex items-end gap-1">
                <span className="font-display text-5xl font-700 text-white">{p.price}</span>
                <span className="mb-1.5 text-ink-200">{p.period}</span>
              </div>
              <ul className="mt-7 space-y-3.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-ink-100/80">
                    <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${p.popular ? 'bg-forge-500 text-white' : 'bg-ink-600 text-forge-400'}`}>
                      <Check className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#free-trial"
                className={`mt-8 w-full ${p.popular ? 'btn-primary' : 'btn-ghost'}`}
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
