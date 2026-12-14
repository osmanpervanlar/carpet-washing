import { useEffect, useState } from 'react';
import { FaPhoneAlt, FaBars, FaTimes } from 'react-icons/fa';
import { site, telLink } from '../siteConfig';

const links = [
  { href: '#hizmetler', label: 'Hizmetler' },
  { href: '#nasil-calisir', label: 'Nasıl Çalışır?' },
  { href: '#hakkimizda', label: 'Hakkımızda' },
  { href: '#sss', label: 'SSS' },
  { href: '#iletisim', label: 'İletişim' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`sticky top-0 z-40 bg-white/95 backdrop-blur transition-shadow ${scrolled ? 'shadow-soft' : ''}`}>
      <div className="container-x flex h-16 items-center justify-between md:h-20">
        <a href="#top" className="flex items-center" aria-label={`${site.name} – ana sayfa`}>
          <img src="/img/logo.svg" alt={site.name} width="266" height="92" className="h-11 w-auto md:h-14" />
        </a>

        <nav aria-label="Ana menü" className="hidden lg:block">
          <ul className="flex items-center gap-7 font-semibold text-brand-900">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-sky-500">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={telLink} className="btn-primary hidden px-5 py-2.5 sm:inline-flex">
            <FaPhoneAlt aria-hidden="true" /> {site.phoneDisplay}
          </a>
          <button
            type="button"
            className="rounded-lg p-2.5 text-2xl text-brand-900 lg:hidden"
            aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={open}
            aria-controls="mobil-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      <nav
        id="mobil-menu"
        aria-label="Mobil menü"
        className={`border-t border-slate-100 bg-white lg:hidden ${open ? 'block' : 'hidden'}`}
      >
        <ul className="container-x flex flex-col py-3 text-lg font-semibold text-brand-900">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="block py-3" onClick={() => setOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
