# Girlsland tanıtım sitesi

https://girlsland.app — [Astro](https://astro.build) ile yazılmış statik site, GitHub Pages'te yayınlanır.

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ klasörüne üretir
```

`main`'e her push'ta `.github/workflows/deploy.yml` siteyi derleyip GitHub Pages'e yükler.

## Sık yapılacaklar

- **Mağaza bağlantıları:** `src/config.ts` içinde `appStore` / `googlePlay` alanlarını doldur; "Çok yakında" rozetleri kendiliğinden kalkar.
- **Yorumlar:** Ana sayfadaki yorum bölümü kaldırıldı (örnek yorumlar gerçekmiş gibi görünmesin). Gerçek kullanıcı yorumları (izinle) toplandığında yeniden eklenebilir.
- **Yasal metinler:** Uygulama reposundaki `lib/core/legal_texts.dart` tek kaynaktır. Değişince uygulama reposunda
  `dart run tool/export_legal_site.dart ../../Girlsland_WebSite` çalıştır, bu repoyu commit/push et.

## Alan adı

`public/CNAME` → `girlsland.app`. Hostinger DNS:

| Tür | Ad | Değer |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | selinuzunoglu.github.io |

`girlsland.com.tr` → Hostinger'da `https://girlsland.app` adresine 301 yönlendirme.

## Uygulama bağlantıları

- `public/.well-known/apple-app-site-association` — iOS Universal Link (şifre sıfırlama bağlantısı uygulamayı açar).
- `public/reset/` — bağlantı uygulamayı açamazsa köprü sayfası.
