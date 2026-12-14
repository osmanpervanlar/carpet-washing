import { FaWhatsapp } from 'react-icons/fa';
import { services, waLink } from '../siteConfig';

export default function Services() {
  return (
    <section id="hizmetler" className="section bg-slate-50" aria-labelledby="hizmetler-baslik">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Hizmetlerimiz</p>
          <h2 id="hizmetler-baslik" className="mt-2 text-3xl md:text-4xl">Ev tekstiliniz için profesyonel yıkama</h2>
          <p className="mt-4 text-lg">Halıdan yorgana kadar her ürünü, dokusuna uygun yöntemle temizliyoruz.</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.slug} id={s.slug} className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-soft">
              <div className="overflow-hidden">
                <img
                  src={s.image}
                  alt={s.alt}
                  width="640"
                  height="480"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl">{s.title}</h3>
                <p className="mt-1 font-semibold text-sky-500">{s.tagline}</p>
                <p className="mt-3 flex-1">{s.text}</p>
                <a
                  href={waLink(`Merhaba, ${s.title.toLowerCase()} hizmeti için fiyat bilgisi alabilir miyim?`)}
                  target="_blank"
                  rel="noopener"
                  className="mt-5 inline-flex items-center gap-2 font-bold text-brand-600 hover:text-brand-800"
                >
                  <FaWhatsapp aria-hidden="true" /> Fiyat sor
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
