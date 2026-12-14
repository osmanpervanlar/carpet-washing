# Yayla Halı Yıkama Fabrikası – Web Sitesi

React + Vite + Tailwind ile hazırlanmış tek sayfalık site. `npm run build` sayfayı önceden HTML olarak üretir;
böylece Google ve yapay zekâ botları içeriği JavaScript çalıştırmadan okuyabilir.

## Bilgileri güncelleme
Telefon, adres, çalışma saatleri, hizmet bölgeleri, hizmet metinleri ve SSS tek dosyada:
**`src/siteConfig.js`**. `TODO` yazan alanları kontrol edin, sonra yeniden derleyin.

## Komutlar
```bash
npm install
npm run dev      # geliştirme sunucusu
npm run build    # yayına hazır dosyalar -> dist/
npm run preview  # dist/ klasörünü yerelde önizle
```

Görselleri değiştirmek için orijinalleri `kaynak-gorseller/` klasörüne koyup
`python3 scripts/optimize-images.py` çalıştırın (Pillow gerekir). WebP çıktılar `public/img/` içine yazılır.

## Derlemede otomatik üretilenler
- `index.html` (içerik, meta etiketleri, LocalBusiness + FAQ + WebSite schema)
- `robots.txt`, `sitemap.xml`, `llms.txt`, `site.webmanifest`

## GoDaddy'ye yükleme (Web Barındırma / cPanel)
1. GoDaddy'de **Ürünlerim → Web Barındırma → Yönet → cPanel Yöneticisi → Dosya Yöneticisi**.
2. `public_html` klasörünü açın. Eski dosyaların yedeğini alın (hepsini seçip **Sıkıştır**).
3. `yayla-site-yayin.zip` dosyasını `public_html` içine **Yükle**, sonra **Ayıkla** (Extract).
   `.htaccess` gizli dosyadır; görmek için Ayarlar → "Gizli dosyaları göster".
4. Siteyi açıp kontrol edin.

## Yayından sonra
- Google Search Console'a siteyi ekleyin ve `https://ALANADI/sitemap.xml` gönderin.
- Google İşletme Profili'ndeki web sitesi adresinin bu siteyle aynı olduğundan emin olun.
