import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const schedule: Record<string, { name: string; trainer: string; time: string }[]> = {
  Mon: [
    { name: 'Strength Power', trainer: 'Marcus Steele', time: '06:00 - 07:00' },
    { name: 'HIIT Burn', trainer: 'Elena Cruz', time: '12:00 - 12:45' },
    { name: 'Mobility Flow', trainer: 'Ava Lin', time: '18:30 - 19:30' },
  ],
  Tue: [
    { name: 'Functional Fit', trainer: 'Diego Ramirez', time: '07:00 - 08:00' },
    { name: 'Powerlifting', trainer: 'Marcus Steele', time: '17:00 - 18:00' },
  ],
  Wed: [
    { name: 'HIIT Burn', trainer: 'Elena Cruz', time: '06:30 - 07:15' },
    { name: 'Yoga & Mobility', trainer: 'Ava Lin', time: '19:00 - 20:00' },
  ],
  Thu: [
    { name: 'Body Transform', trainer: 'Diego Ramirez', time: '12:00 - 13:00' },
    { name: 'Strength Power', trainer: 'Marcus Steele', time: '18:00 - 19:00' },
  ],
  Fri: [
    { name: 'Conditioning', trainer: 'Elena Cruz', time: '07:00 - 07:45' },
    { name: 'Mobility Flow', trainer: 'Ava Lin', time: '17:30 - 18:30' },
  ],
  Sat: [
    { name: 'Open Gym WOD', trainer: 'All Coaches', time: '09:00 - 10:30' },
  ],
};

export default function Schedule() {
  const [active, setActive] = useState('Mon');
  const [booked, setBooked] = useState<string | null>(null);

  const handleBook = (key: string) => setBooked(key);

  return (
    <section id="schedule" className="relative py-24 sm:py-28 lg:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow justify-center">Weekly Schedule</span>
          <h2 className="mt-4 font-display text-4xl font-700 uppercase text-white sm:text-5xl">
            Find Your <span className="text-forge-500">Class</span>
          </h2>
        </div>

        {/* Day tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-2 sm:gap-3">
          {days.map((d) => (
            <button
              key={d}
              onClick={() => { setActive(d); setBooked(null); }}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold uppercase tracking-wide transition-all ${
                active === d
                  ? 'bg-forge-500 text-white shadow-lg shadow-forge-500/30'
                  : 'bg-ink-700/50 text-ink-100/70 hover:bg-ink-600 hover:text-white'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Classes */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {schedule[active].map((c, i) => {
            const key = `${active}-${i}`;
            const isBooked = booked === key;
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="card p-6"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-xl font-600 uppercase text-white">{c.name}</h3>
                    <p className="mt-1 text-sm text-ink-100/60">with {c.trainer}</p>
                  </div>
                  <span className="rounded-lg bg-ink-600 px-3 py-1.5 text-xs font-semibold text-forge-400">{c.time}</span>
                </div>
                <button
                  onClick={() => handleBook(key)}
                  disabled={isBooked}
                  className={`mt-5 w-full ${isBooked ? 'btn-ghost cursor-default' : 'btn-primary'}`}
                >
                  {isBooked ? (<><Check className="h-4 w-4" /> Booked</>) : 'Book Class'}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
