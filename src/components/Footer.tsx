import { Dumbbell, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Memberships', href: '#memberships' },
  { label: 'Contact', href: '#contact' },
];

const socials = [Instagram, Twitter, Facebook, Youtube];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-ink-900 pt-16 pb-8">
      <div className="container-x">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-forge-500 text-white">
                <Dumbbell className="h-5 w-5" />
              </span>
              <span className="font-display text-lg font-700 uppercase tracking-wider text-white">
                Iron<span className="text-forge-500">Forge</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-ink-100/60">
              Train smarter. Push harder. Become the strongest version of yourself.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((S, i) => (
                <a key={i} href="#" onClick={(e) => e.preventDefault()} className="grid h-9 w-9 place-items-center rounded-full bg-ink-700 text-ink-100 transition-colors hover:bg-forge-500 hover:text-white" aria-label="Social link">
                  <S className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-600 uppercase tracking-wider text-white">Explore</h4>
            <ul className="mt-4 space-y-2.5">
              {nav.map((l) => (
                <li key={l.href}><a href={l.href} className="text-sm text-ink-100/65 transition-colors hover:text-forge-400">{l.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-600 uppercase tracking-wider text-white">Programs</h4>
            <ul className="mt-4 space-y-2.5">
              {['Strength Training', 'Personal Training', 'HIIT Training', 'Yoga & Mobility'].map((p) => (
                <li key={p}><a href="#programs" className="text-sm text-ink-100/65 transition-colors hover:text-forge-400">{p}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-600 uppercase tracking-wider text-white">Visit Us</h4>
            <p className="mt-4 text-sm text-ink-100/65">1420 Forge Avenue, Suite 200<br />Metro City, ST 90210</p>
            <p className="mt-3 text-sm text-ink-100/65">+1 (555) 010-2020<br />hello@ironforgedemo.com</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-xs text-ink-300">© 2026 Iron Forge Fitness — Demo Website</p>
          <div className="flex gap-6">
            <a href="#" onClick={(e) => e.preventDefault()} className="text-xs text-ink-300 transition-colors hover:text-forge-400">Privacy Policy</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="text-xs text-ink-300 transition-colors hover:text-forge-400">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
