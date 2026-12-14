// Tüm işletme bilgileri burada. Bir bilgi değişirse sadece bu dosyayı güncelleyin;
// sayfa metinleri, Google için yapısal veri (schema) ve SSS otomatik güncellenir.
// "TODO" yazan alanları gerçek bilgilerle doğrulayın.

export const site = {
  name: 'Yayla Halı Yıkama Fabrikası',
  shortName: 'Yayla Halı Yıkama',
  url: 'https://www.yayla-haliyikama.com',
  phoneDisplay: '0 (534) 737 59 87',
  phone: '+905347375987',
  whatsapp: '905347375987', // TODO: WhatsApp numarası farklıysa değiştirin
  email: '', // TODO: geçerli e-posta adresi (boşsa sitede gösterilmez)
  address: {
    street: 'Kızılpınar Mah. Malkoçlar Cad. No:6',
    district: 'Çerkezköy',
    city: 'Tekirdağ',
    postalCode: '59500', // TODO: posta kodunu doğrulayın
    country: 'TR',
  },
  geo: { lat: 41.2678317, lng: 27.9679066 },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=YAYLA+HALI+YIKAMA+FABR%C4%B0KASI+%C3%87erkezk%C3%B6y',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2998.8853703684968!2d27.96790657557179!3d41.267831703403324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14b5274d537137a1%3A0x6bd22b05c7d91c07!2sYAYLA%20HALI%20YIKAMA%20FABR%C4%B0KAS%C4%B0!5e0!3m2!1str!2str!4v1741476127393!5m2!1str!2str',
  // Çalışma saatleri (Osman onayladı)
  hours: { days: 'Pazartesi – Cumartesi', open: '09:00', close: '18:00' },
  hoursSchemaDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  serviceAreas: ['Çerkezköy', 'Kızılpınar', 'Kapaklı', 'Veliköy'],
  social: {
    facebook: 'https://www.facebook.com/YAYLAHALI.YKM/',
    instagram: 'https://www.instagram.com/yaylahaliyikama59/',
  },
};

export const telLink = `tel:${site.phone}`;
export const waLink = (text = 'Merhaba, halı yıkama hizmeti hakkında bilgi almak istiyorum.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
export const fullAddress = `${site.address.street}, ${site.address.district} / ${site.address.city}`;

export const services = [
  {
    slug: 'hali-yikama',
    title: 'Halı Yıkama',
    tagline: 'Her türlü halıya fabrikada derinlemesine temizlik',
    text: 'Halılarınızı adresinizden ücretsiz alıyor, fabrikamızda halının cinsine uygun yöntemle yıkıyor, kurutup paketleyerek geri teslim ediyoruz. Makine halısı, el dokuma, yün, shaggy ve bambu halılar için ayrı yıkama programları uygulanır.',
    image: '/img/hali-yikama-640.webp',
    alt: 'Fabrikada makineyle yıkanan halı',
  },
  {
    slug: 'koltuk-yikama',
    title: 'Koltuk Yıkama',
    tagline: 'Koltuklarınız yerinde, kumaşına zarar vermeden',
    text: 'Koltuk takımlarınızı evinizde veya iş yerinizde profesyonel makinelerle yıkıyoruz. Kumaş türüne uygun ürünlerle leke, toz ve koku giderilir; koltuklar kısa sürede kurur.',
    image: '/img/koltuk-yikama-640.webp',
    alt: 'Profesyonel makineyle koltuk yıkama',
  },
  {
    slug: 'perde-yikama',
    title: 'Perde Yıkama',
    tagline: 'Sökme, yıkama, ütü ve takma dahil',
    text: 'Perdelerinizi evinizden alıyor, kumaşına özel programla yıkayıp ütülüyor ve yerine takıyoruz. Tül, fon ve güneşlik perdeler için uygundur.',
    image: '/img/perde-yikama-640.webp',
    alt: 'Yıkanmış ve ütülenmiş temiz perdeler',
  },
  {
    slug: 'stor-perde-yikama',
    title: 'Stor Perde Yıkama',
    tagline: 'Stor ve zebra perdelerde leke ve kire son',
    text: 'Stor perdeler mekanizmasına zarar verilmeden özel ekipman ve deterjanlarla temizlenir, ilk günkü görünümüne kavuşturulur.',
    image: '/img/stor-perde-yikama-640.webp',
    alt: 'Temizlenmiş stor perde',
  },
  {
    slug: 'yorgan-battaniye-yikama',
    title: 'Yorgan ve Battaniye Yıkama',
    tagline: 'Yüksek ısıda hijyenik yıkama',
    text: 'Yorgan ve battaniyeler özel deterjanlar ve yüksek sıcaklıkta yıkanır, alerjen ve mikroplardan arındırılarak katlanmış ve paketlenmiş halde teslim edilir.',
    image: '/img/yorgan-battaniye-yikama-640.webp',
    alt: 'Yıkanıp katlanmış battaniyeler',
  },
  {
    slug: 'yatak-yikama',
    title: 'Yatak Yıkama',
    tagline: 'Toz akarı ve kötü kokulara karşı',
    text: 'Yataklarınız anti-alerjik ürünler ve güçlü vakumlu makinelerle yerinde temizlenir. Toz akarları, lekeler ve kötü kokular giderilir.',
    image: '/img/yatak-yikama-640.webp',
    alt: 'Vakumlu makineyle yatak temizliği',
  },
];

export const steps = [
  { title: 'Arayın veya yazın', text: 'Telefon ya da WhatsApp ile size uygun alım gününü belirleyelim.' },
  { title: 'Adresinizden alalım', text: 'Ekibimiz halılarınızı ücretsiz olarak kapınızdan teslim alır.' },
  { title: 'Fabrikada yıkayalım', text: 'Halılar cinsine göre yıkanır, durulanır ve kontrollü ortamda kurutulur.' },
  { title: 'Paketli teslim edelim', text: 'Tertemiz ve paketlenmiş halılarınızı kapınıza geri getiririz.' },
];

// SSS: hem sayfada görünür hem de Google / yapay zekâ için FAQ şeması olarak eklenir.
// Kesin bilgi verdikçe cevapları netleştirin (ör. "3–5 iş günü", "m² fiyatı X TL").
export const faqs = [
  {
    q: 'Yayla Halı Yıkama nerede?',
    a: `Fabrikamız ${fullAddress} adresindedir. Çerkezköy ve çevresine servis veriyoruz.`,
  },
  {
    q: 'Halıları evden alıp geri getiriyor musunuz?',
    a: 'Evet. Servis bölgemizdeki adreslerden halılarınızı ücretsiz alıyor, yıkandıktan sonra paketlenmiş olarak kapınıza teslim ediyoruz.',
  },
  {
    q: 'Hangi bölgelere hizmet veriyorsunuz?',
    a: `${site.serviceAreas.join(', ')} ve çevresine hizmet veriyoruz. Adresinizin servis bölgesinde olup olmadığını telefonla veya WhatsApp üzerinden sorabilirsiniz.`,
  },
  {
    q: 'Kapaklı’da halı yıkama hizmetiniz var mı?',
    a: 'Evet. Kapaklı’daki adreslerden halılarınızı ücretsiz alıyor, Çerkezköy’deki fabrikamızda yıkayıp paketli olarak geri teslim ediyoruz. Kapaklı’da koltuk, yatak ve perde yıkama hizmeti de veriyoruz.',
  },
  {
    q: 'Kızılpınar ve Veliköy’den halı alıyor musunuz?',
    a: 'Evet. Fabrikamız zaten Kızılpınar’da; Kızılpınar ve Veliköy’deki ev ve iş yerlerinden halı, yorgan ve battaniyeleri ücretsiz alıp teslim ediyoruz.',
  },
  {
    q: 'Halı yıkama fiyatları nasıl belirleniyor?',
    a: 'Fiyat halının metrekaresine ve cinsine (makine halısı, yün, el dokuma, shaggy vb.) göre belirlenir. Güncel fiyat için bizi arayabilir veya WhatsApp’tan halınızın ölçüsünü ve fotoğrafını gönderebilirsiniz.',
  },
  {
    q: 'Halılarım kaç günde teslim edilir?',
    a: 'Teslim süresi halının cinsine, kuruma süresine ve yoğunluğa göre değişir. Alım sırasında size net teslim günü bildiriyoruz.',
  },
  {
    q: 'Hangi halı türlerini yıkıyorsunuz?',
    a: 'Makine halısı, yün halı, el dokuma halı, shaggy, bambu ve kilim gibi her türlü halıyı, cinsine uygun yöntemle yıkıyoruz.',
  },
  {
    q: 'Koltuk ve yatak yıkama evde mi yapılıyor?',
    a: 'Evet. Koltuk ve yatak yıkama, profesyonel makinelerle evinizde veya iş yerinizde yapılır.',
  },
  {
    q: 'Çalışma saatleriniz nedir?',
    a: `${site.hours.days} ${site.hours.open}–${site.hours.close} saatleri arasında hizmet veriyoruz.`,
  },
];
