import { FaFacebook, FaInstagram } from 'react-icons/fa';
import { site, services, telLink, fullAddress } from '../siteConfig';

export default function Footer() {
  return (
    <footer className="bg-brand-900 pb-24 pt-14 text-slate-300 md:pb-10">
      <div className="container-x grid gap-10 md:grid-cols-3">
        <div>
          <img src="/img/logo-beyaz.svg" alt={site.name} width="266" height="92" loading="lazy" className="h-14 w-auto" />
          <p className="mt-3">{fullAddress}</p>
          <a href={telLink} className="mt-2 block font-bold text-white hover:text-sky-400">{site.phoneDisplay}</a>
        </div>
        <div>
          <p className="font-bold text-white">Hizmetler</p>
          <ul className="mt-3 space-y-2">
            {services.map((s) => (
              <li key={s.slug}><a href={`#${s.slug}`} className="hover:text-white">{s.title}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold text-white">Bizi takip edin</p>
          <div className="mt-3 flex gap-4 text-2xl">
            {site.social.facebook && (
              <a href={site.social.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="hover:text-white"><FaFacebook /></a>
            )}
            {site.social.instagram && (
              <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="hover:text-white"><FaInstagram /></a>
            )}
          </div>
        </div>
      </div>
      <p className="container-x mt-10 border-t border-white/10 pt-6 text-sm">
        © {new Date().getFullYear()} {site.name}. Tüm hakları saklıdır.
      </p>
    </footer>
  );
}
