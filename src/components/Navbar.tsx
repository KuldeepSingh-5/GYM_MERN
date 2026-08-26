import { useEffect, useState } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Memberships', href: '#memberships' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ink-900/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between lg:h-20">
        <a href="#home" className="flex items-center gap-2.5" aria-label="Iron Forge Fitness home">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-forge-500 text-white shadow-lg shadow-forge-500/30">
            <Dumbbell className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-700 uppercase tracking-wider text-white sm:text-xl">
            Iron<span className="text-forge-500">Forge</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium uppercase tracking-wide text-ink-100/80 transition-colors hover:text-forge-400"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a href="#free-trial" className="btn-primary">Join Now</a>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container-x pb-6 pt-2">
          <ul className="glass rounded-2xl p-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium uppercase tracking-wide text-ink-100/90 transition-colors hover:bg-white/5 hover:text-forge-400"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="p-2">
              <a href="#free-trial" onClick={() => setOpen(false)} className="btn-primary w-full">Join Now</a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
