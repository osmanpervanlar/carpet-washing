import { FaPhoneAlt, FaWhatsapp, FaTruck, FaIndustry, FaLeaf, FaHome } from 'react-icons/fa';
import { site, telLink, waLink } from '../siteConfig';

const badges = [
  { icon: FaTruck, text: 'Ücretsiz alım ve teslim' },
  { icon: FaIndustry, text: 'Fabrikada makineli yıkama' },
  { icon: FaHome, text: 'Evde koltuk ve yatak yıkama' },
  { icon: FaLeaf, text: 'Kumaşa uygun, hijyenik ürünler' },
];

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-brand-900">
      <img
        src="/img/fabrika-hali-yikama-makinesi-1600.webp"
        srcSet="/img/fabrika-hali-yikama-makinesi-800.webp 800w, /img/fabrika-hali-yikama-makinesi-1600.webp 1600w"
        sizes="100vw"
        alt="Yayla Halı Yıkama Fabrikası'nda otomatik halı yıkama makinesi"
        width="1600"
        height="914"
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-50"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-900 via-brand-900/80 to-brand-900/30" />

      <div className="container-x py-20 md:py-32">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white ring-1 ring-white/20">
          <span className="h-2 w-2 rounded-full bg-leaf-400" /> {site.address.district} / {site.address.city}
        </p>
        <h1 className="max-w-3xl text-4xl leading-tight text-white md:text-6xl">
          Yayla Halı Yıkama: <span className="text-sky-400">tertemiz halılar</span>, kapınıza kadar.
          <span className="mt-3 block text-2xl font-bold text-slate-200 md:text-3xl">Çerkezköy halı yıkama fabrikası</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-200 md:text-xl">
          {site.name} olarak halı, koltuk, perde, yorgan ve yatak yıkama hizmeti veriyoruz. Halılarınızı
          adresinizden ücretsiz alıyor, fabrikamızda yıkayıp paketli teslim ediyoruz.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={telLink} className="btn-primary bg-sky-500 text-lg hover:bg-sky-400">
            <FaPhoneAlt aria-hidden="true" /> Hemen Arayın
          </a>
          <a href={waLink()} className="btn-wa text-lg" target="_blank" rel="noopener">
            <FaWhatsapp aria-hidden="true" className="text-xl" /> WhatsApp ile Yazın
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 bg-brand-900/70 backdrop-blur">
        <ul className="container-x grid grid-cols-2 gap-4 py-5 text-sm font-semibold text-white md:grid-cols-4 md:text-base">
          {badges.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <Icon aria-hidden="true" className="shrink-0 text-xl text-leaf-400" /> {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
