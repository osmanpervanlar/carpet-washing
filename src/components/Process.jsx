import { steps } from '../siteConfig';

export default function Process() {
  return (
    <section id="nasil-calisir" className="section" aria-labelledby="surec-baslik">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Nasıl çalışır?</p>
          <h2 id="surec-baslik" className="mt-2 text-3xl md:text-4xl">4 adımda tertemiz halılar</h2>
        </div>
        <ol className="mt-12 grid gap-6 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="relative rounded-2xl border border-slate-200 p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-600 text-xl font-extrabold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg">{s.title}</h3>
              <p className="mt-2">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
