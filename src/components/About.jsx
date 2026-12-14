import { FaCheckCircle } from 'react-icons/fa';
import { site } from '../siteConfig';

const points = [
  'Fabrika ortamında, halının cinsine göre ayrı yıkama programı',
  'Kumaşa zarar vermeyen, hijyenik temizlik ürünleri',
  'Ücretsiz adresten alım ve paketli teslimat',
  'Koltuk, yatak ve stor perde için yerinde temizlik',
];

export default function About() {
  return (
    <section id="hakkimizda" className="section bg-brand-50" aria-labelledby="hakkimizda-baslik">
      <div className="container-x grid items-center gap-12 md:grid-cols-2">
        <div className="grid gap-4">
          <img
            src="/img/hali-yikama-fabrikasi-900.webp"
            alt="Halı yıkama fabrikasında yıkama makinesi"
            width="900"
            height="427"
            loading="lazy"
            className="w-full rounded-2xl object-cover shadow-soft"
          />
          <img
            src="/img/yerinde-koltuk-hali-temizligi-900.webp"
            alt="Ekibimiz makineyle yerinde halı temizliği yaparken"
            width="900"
            height="650"
            loading="lazy"
            className="w-full rounded-2xl object-cover shadow-soft"
          />
        </div>
        <div>
          <p className="eyebrow">Hakkımızda</p>
          <h2 id="hakkimizda-baslik" className="mt-2 text-3xl md:text-4xl">Her adımda özenli temizlik</h2>
          <p className="mt-5 text-lg">
            {site.name}, {site.address.district}'te faaliyet gösteren bir halı ve ev tekstili yıkama
            işletmesidir. Evinizin ve iş yerinizin temizliği sağlığınız ve konforunuz için önemlidir. Halılarınızdan
            koltuklarınıza, perdelerinizden yataklarınıza kadar ev tekstili ürünlerinizi, dokusuna zarar vermeden
            derinlemesine temizliyoruz.
          </p>
          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex gap-3">
                <FaCheckCircle aria-hidden="true" className="mt-1 shrink-0 text-leaf-500" /> <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
