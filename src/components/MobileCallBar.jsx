import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { telLink, waLink } from '../siteConfig';

// Mobilde ekranın altında sabit duran arama / WhatsApp butonları
export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white/95 p-2 backdrop-blur md:hidden">
      <a href={telLink} className="btn-primary py-3"><FaPhoneAlt aria-hidden="true" /> Ara</a>
      <a href={waLink()} target="_blank" rel="noopener" className="btn-wa py-3"><FaWhatsapp aria-hidden="true" className="text-xl" /> WhatsApp</a>
    </div>
  );
}
