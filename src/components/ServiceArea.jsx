import { FaMapMarkerAlt } from 'react-icons/fa';
import { site } from '../siteConfig';

export default function ServiceArea() {
  return (
    <section id="bolgeler" className="section" aria-labelledby="bolge-baslik">
      <div className="container-x text-center">
        <p className="eyebrow">Hizmet bölgelerimiz</p>
        <h2 id="bolge-baslik" className="mt-2 text-3xl md:text-4xl">{site.address.district} ve çevresinde halı yıkama</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg">
          Aşağıdaki bölgelerden halılarınızı ücretsiz alıp teslim ediyoruz. Adresiniz listede yoksa bize sorun.
        </p>
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {site.serviceAreas.map((a) => (
            <li key={a} className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-5 py-2.5 font-semibold text-brand-900">
              <FaMapMarkerAlt aria-hidden="true" className="text-sky-500" /> {a}
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-8 max-w-2xl text-slate-600">
          Çerkezköy, Kızılpınar, Kapaklı ve Veliköy’de <strong className="text-brand-900">halı yıkama</strong>,{' '}
          <strong className="text-brand-900">koltuk yıkama</strong>, perde, yorgan ve yatak yıkama hizmetimizden ücretsiz
          alım ve teslimatla yararlanabilirsiniz.
        </p>
      </div>
    </section>
  );
}
