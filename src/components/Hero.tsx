import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

const Hero3D = lazy(() => import('./Hero3D'));

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-ink-900">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/6389516/pexels-photo-6389516.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          className="h-full w-full object-cover opacity-25"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/85 to-ink-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(249,115,22,0.18),transparent_55%)]" />
      </div>

      {/* 3D layer */}
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <Hero3D />
        </Suspense>
      </div>

      {/* Content */}
      <div className="container-x relative z-10 flex min-h-[100svh] flex-col justify-center pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <span className="section-eyebrow mb-5">
            <span className="h-px w-8 bg-forge-500" /> Premium Gym & Performance
          </span>
          <h1 className="font-display text-5xl font-700 uppercase leading-[0.95] text-white sm:text-6xl lg:text-7xl xl:text-8xl">
            Build Your <span className="text-forge-500">Strongest</span> Self
          </h1>
          <p className="mt-6 max-w-xl text-base text-ink-100/80 sm:text-lg">
            Train smarter. Push harder. Become the strongest version of yourself.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#free-trial" className="btn-primary group">
              Start Your Free Trial
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#memberships" className="btn-ghost">
              Explore Memberships
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5 text-xs uppercase tracking-wider text-ink-200">
            <button className="flex items-center gap-2 text-ink-100/70 transition-colors hover:text-forge-400">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15">
                <Play className="h-3.5 w-3.5 fill-current" />
              </span>
              Watch the tour
            </button>
            <span className="hidden sm:block">No commitment · Cancel anytime</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/15 p-1.5">
          <motion.span
            className="h-2 w-1 rounded-full bg-forge-500"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
    </section>
  );
}
