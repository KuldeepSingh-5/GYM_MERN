import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Send } from 'lucide-react';

const goals = ['Lose Weight', 'Build Muscle', 'Improve Endurance', 'General Fitness', 'Athletic Performance'];

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'goal' | 'date', string>>;

export default function FreeTrial() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', goal: '', date: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email address.';
    if (!/^[0-9+\s()-]{7,}$/.test(form.phone)) e.phone = 'Enter a valid phone number.';
    if (!form.goal) e.goal = 'Select a training goal.';
    if (!form.date) e.date = 'Pick a preferred date.';
    return e;
  };

  const handleSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) setSubmitted(true);
  };

  const update = (k: keyof typeof form) => (v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k as keyof Errors]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  return (
    <section id="free-trial" className="relative py-24 sm:py-28 lg:py-32">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/13219986/pexels-photo-13219986.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt=""
          className="h-full w-full object-cover opacity-15"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-900/90 to-ink-900" />
      </div>

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="card overflow-hidden p-8 sm:p-10 lg:p-12"
          >
            <div className="text-center">
              <span className="section-eyebrow justify-center">Free Trial</span>
              <h2 className="mt-4 font-display text-3xl font-700 uppercase text-white sm:text-4xl lg:text-5xl">
                Your First Workout <span className="text-forge-500">Starts Here</span>
              </h2>
              <p className="mt-3 text-ink-100/70">One session. Zero cost. Zero pressure. See if Iron Forge is your fit.</p>
            </div>

            {submitted ? (
              <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl bg-forge-500/10 p-8 text-center">
                <CheckCircle2 className="h-14 w-14 text-forge-500" />
                <h3 className="font-display text-2xl font-600 uppercase text-white">You're Booked!</h3>
                <p className="max-w-md text-sm text-ink-100/75">
                  Thanks, {form.name.split(' ')[0]}. We'll confirm your free trial at {form.email} shortly. (Demo only — no email is sent.)
                </p>
                <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', goal: '', date: '' }); }} className="btn-ghost">
                  Book another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-10 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full Name" error={errors.name}>
                    <input type="text" value={form.name} onChange={(e) => update('name')(e.target.value)} placeholder="Jane Doe" className="input" />
                  </Field>
                  <Field label="Email" error={errors.email}>
                    <input type="email" value={form.email} onChange={(e) => update('email')(e.target.value)} placeholder="jane@email.com" className="input" />
                  </Field>
                  <Field label="Phone" error={errors.phone}>
                    <input type="tel" value={form.phone} onChange={(e) => update('phone')(e.target.value)} placeholder="+1 555 000 0000" className="input" />
                  </Field>
                  <Field label="Preferred Date" error={errors.date}>
                    <input type="date" value={form.date} onChange={(e) => update('date')(e.target.value)} className="input" />
                  </Field>
                </div>
                <Field label="Preferred Training Goal" error={errors.goal}>
                  <select value={form.goal} onChange={(e) => update('goal')(e.target.value)} className="input">
                    <option value="">Select a goal…</option>
                    {goals.map((g) => <option key={g} value={g}>{g}</option>)}
                  </select>
                </Field>
                <button type="submit" className="btn-primary w-full">
                  Book My Free Trial <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-100/70">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-forge-400">{error}</span>}
    </label>
  );
}
