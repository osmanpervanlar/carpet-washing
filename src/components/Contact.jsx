import { useState } from 'react';
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt, FaClock, FaEnvelope } from 'react-icons/fa';
import { site, telLink, waLink, fullAddress } from '../siteConfig';

export default function Contact() {
  const [form, setForm] = useState({ name: '', service: 'Halı Yıkama', address: '', note: '' });
  const [showMap, setShowMap] = useState(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const text = [
      'Merhaba, randevu almak istiyorum.',
      `Ad: ${form.name}`,
      `Hizmet: ${form.service}`,
      form.address && `Adres: ${form.address}`,
      form.note && `Not: ${form.note}`,
    ].filter(Boolean).join('\n');
    window.open(waLink(text), '_blank', 'noopener');
  };

  const input = 'w-full rounded-xl border border-slate-300 px-4 py-3 focus:border-sky-400 focus:ring-2 focus:ring-sky-200';

  return (
    <section id="iletisim" className="section" aria-labelledby="iletisim-baslik">
      <div className="container-x grid gap-10 lg:grid-cols-2">
        <div>
          <p className="eyebrow">İletişim</p>
          <h2 id="iletisim-baslik" className="mt-2 text-3xl md:text-4xl">Ücretsiz alım için hemen ulaşın</h2>
          <address className="mt-8 space-y-5 not-italic">
            <a href={telLink} className="flex items-center gap-4 text-lg font-bold text-brand-900 hover:text-sky-500">
              <FaPhoneAlt aria-hidden="true" className="text-sky-500" /> {site.phoneDisplay}
            </a>
            <a href={waLink()} target="_blank" rel="noopener" className="flex items-center gap-4 text-lg font-bold text-brand-900 hover:text-sky-500">
              <FaWhatsapp aria-hidden="true" className="text-xl text-[#25D366]" /> WhatsApp ile yazın
            </a>
            {site.email && (
              <a href={`mailto:${site.email}`} className="flex items-center gap-4 text-lg hover:text-sky-500">
                <FaEnvelope aria-hidden="true" className="text-sky-500" /> {site.email}
              </a>
            )}
            <p className="flex gap-4 text-lg">
              <FaMapMarkerAlt aria-hidden="true" className="mt-1 shrink-0 text-sky-500" />
              <a href={site.mapsUrl} target="_blank" rel="noopener" className="hover:text-sky-500">{fullAddress}</a>
            </p>
            <p className="flex items-center gap-4 text-lg">
              <FaClock aria-hidden="true" className="text-sky-500" /> {site.hours.days}, {site.hours.open}–{site.hours.close}
            </p>
          </address>

          <div className="mt-8 overflow-hidden rounded-2xl bg-slate-100 shadow-soft">
            {showMap ? (
              <iframe
                title={`${site.name} harita konumu`}
                src={site.mapsEmbed}
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <button type="button" onClick={() => setShowMap(true)} className="flex h-72 w-full flex-col items-center justify-center gap-2 font-bold text-brand-700">
                <FaMapMarkerAlt aria-hidden="true" className="text-3xl text-sky-500" />
                Haritayı göster
              </button>
            )}
          </div>
        </div>

        <form onSubmit={submit} className="rounded-3xl bg-brand-900 p-6 text-white shadow-soft md:p-10">
          <h3 className="text-2xl text-white">Randevu talebi</h3>
          <p className="mt-2 text-slate-300">Formu doldurun, mesajınız WhatsApp üzerinden bize iletilsin.</p>
          <div className="mt-6 space-y-4 text-slate-900">
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-200">Adınız</span>
              <input name="name" required value={form.name} onChange={update} className={input} autoComplete="name" />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-200">Hizmet</span>
              <select name="service" value={form.service} onChange={update} className={input}>
                {['Halı Yıkama', 'Koltuk Yıkama', 'Perde Yıkama', 'Stor Perde Yıkama', 'Yorgan ve Battaniye Yıkama', 'Yatak Yıkama'].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-200">Adres / Mahalle</span>
              <input name="address" value={form.address} onChange={update} className={input} autoComplete="street-address" />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-200">Notunuz (ör. halı adedi, ölçüsü)</span>
              <textarea name="note" rows="3" value={form.note} onChange={update} className={input} />
            </label>
            <button type="submit" className="btn-wa w-full text-lg">
              <FaWhatsapp aria-hidden="true" className="text-xl" /> WhatsApp ile gönder
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
