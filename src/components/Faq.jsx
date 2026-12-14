import { faqs } from '../siteConfig';

export default function Faq() {
  return (
    <section id="sss" className="section bg-slate-50" aria-labelledby="sss-baslik">
      <div className="container-x max-w-3xl">
        <div className="text-center">
          <p className="eyebrow">Sıkça sorulan sorular</p>
          <h2 id="sss-baslik" className="mt-2 text-3xl md:text-4xl">Merak ettikleriniz</h2>
        </div>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} className="group rounded-2xl bg-white p-5 shadow-sm open:shadow-soft" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-brand-900">
                <h3 className="text-lg font-bold">{f.q}</h3>
                <span aria-hidden="true" className="text-2xl text-sky-500 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
