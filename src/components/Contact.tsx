import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageCircle } from 'lucide-react';

const hours = [
  { day: 'Mon - Fri', time: '5:00 AM - 11:00 PM' },
  { day: 'Saturday', time: '7:00 AM - 9:00 PM' },
  { day: 'Sunday', time: '8:00 AM - 6:00 PM' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.message.trim().length < 5) {
      setError('Please fill in all fields with a valid email and message.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28 lg:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow justify-center">Contact</span>
          <h2 className="mt-4 font-display text-4xl font-700 uppercase text-white sm:text-5xl">
            Get In <span className="text-forge-500">Touch</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="card p-8"
          >
            <h3 className="font-display text-2xl font-600 uppercase text-white">Visit The Forge</h3>
            <p className="mt-2 text-sm text-ink-100/70">Demo details below — replace with your real info anytime.</p>

            <ul className="mt-7 space-y-5">
              <ContactRow icon={MapPin} title="Address" lines={['1420 Forge Avenue, Suite 200', 'Metro City, ST 90210']} />
              <ContactRow icon={Phone} title="Phone" lines={['+1 (555) 010-2020']} />
              <ContactRow icon={Mail} title="Email" lines={['hello@ironforgedemo.com']} />
              <ContactRow icon={Clock} title="Opening Hours" lines={hours.map((h) => `${h.day}: ${h.time}`)} />
            </ul>

            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-95 sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" /> Chat on WhatsApp (Demo)
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="card p-8"
          >
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                <CheckCircle2 className="h-14 w-14 text-forge-500" />
                <h3 className="font-display text-2xl font-600 uppercase text-white">Message Sent</h3>
                <p className="max-w-sm text-sm text-ink-100/75">Thanks for reaching out, {form.name.split(' ')[0]}! We'll get back to you soon. (Demo only — no message is sent.)</p>
                <button onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }); }} className="btn-ghost">Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-100/70">Name</span>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" className="input" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-100/70">Email</span>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" className="input" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-100/70">Message</span>
                  <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we help?" className="input resize-none" />
                </label>
                {error && <p className="text-xs text-forge-400">{error}</p>}
                <button type="submit" className="btn-primary w-full">Send Message <Send className="h-4 w-4" /></button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon: Icon, title, lines }: { icon: typeof MapPin; title: string; lines: string[] }) {
  return (
    <li className="flex gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink-600 text-forge-500">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-200">{title}</p>
        {lines.map((l) => <p key={l} className="text-sm text-ink-100/85">{l}</p>)}
      </div>
    </li>
  );
}
