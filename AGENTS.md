# AGENTS.md — sefacan.tr Proje ve Tasarım Kuralları

Bu dosya, **sefacan.tr** projesi üzerinde çalışan yapay zeka ajanları için tek doğruluk kaynağıdır (source of truth). Projede yapılacak tüm tasarım, arayüz, güvenlik ve backend geliştirme kararları aşağıdaki kurallara uygun olmalıdır.

---

## 1. Proje Amacı ve Konsept
**sefacan.tr**, Sefa Can'ın kişisel web sitesi ve etkileşimli portföyüdür.
- Sitenin merkezinde, Sefa Can hakkında kapsamlı ve güncel bilgilere sahip bir **kişisel yapay zeka ajanı** yer alır.
- Hedef kitle: İşverenler, İK uzmanları, teknik liderler, iş ortakları ve meraklı ziyaretçiler.
- Ziyaretçiler siteye girer girmez doğrudan **sohbet kutusu** ve **önerilen hızlı soru kartlarıyla** karşılaşır; klasik portföy bölümleri için üst menüde ayrı butonlar bulunmaz (bunlar doğrudan ajan ve hızlı kartlar üzerinden yanıtlanır).

---

## 2. Tasarım Sistemi ve Görsel Kurallar

### Renk Paleti (Monokrom Siyah/Gri + Tek Elektrik Mavisi Vurgu)
- **Zemin ve Yüzeyler:** Saf siyah ve nötr koyu gri monokrom palet (`#000000`, `#050505`, `#0e0e0e`, `#181818`). Maviye kaçan koyu tonlar kullanılmaz.
- **Metin ve Çizgiler:** Ana metin `#ffffff`, ikincil metin `#9b9b9b`, soluk metin `#666666`, kenarlıklar `#242424` / `#2e2e2e`.
- **Elektrik Mavisi (`#00d4ff` / `#7ce8ff`):** Tasarımdaki **tek sabit renkli vurgu** yalnızca:
  1. Ortadaki sohbet kutusundan donanım birimlerine doğru akan veri ışığında,
  2. Işık ulaştığında donanım birimlerinin minik LED göstergesinde,
  3. **"Ajan çevrimiçi"** yanındaki Ethernet aktivite LED'inde kullanılır.
- **Marka Renkleri (Yalnızca Hover'da):** E-posta (`#EA4335`), LinkedIn (`#0A66C2`) ve GitHub (`#24292F`) butonları normal durumda tamamen nötr gri/beyaz temaya uyar; yalnızca fare üzerine geldiğinde kendi marka renklerinde yanar.

### Tipografi
- **Başlıklar, Logo ve Teknik Etiketler:** `Bricolage Grotesque` (500, 600, 700).
- **Gövde ve Sohbet Metinleri:** `IBM Plex Sans` (400, 500, 600).

### Arka Plan ve İşlemci Mimarisi
- **Anakart Arka Plan Görseli (`assets/motherboard-city.jpg`):** İlk bakışta gerçek bir anakart olduğu belli olan (sağ/sol kanatlarda RAM modülleri, VRM soğutucular, kapasitörler; ortada CPU soketi ve PCB yolları), monokrom siyah-gri makro görsel. Düşük opaklıkta (`~0.34`), üstten hafif aydınlık, alta doğru yumuşakça kararan maske ve merkez vinyeti ile ön planı bozmadan derinlik verir.
- **Dinamik SVG İşlemci Mimarisi (`#cpu-canvas`):** Merkezdeki sohbet kutusunun kenarlarından çıkan 3'er paralel, 45° açılı PCB veri yolları ve via noktaları 6 donanım birimine bağlanır (`NPU CORE`, `ALU / FPU`, `L1 / L2 / L3 CACHE`, `CONTROL UNIT`, `DDR5 RAM`, `NVMe KB`).
- **Veri Akışı Etkileşimi:** Elektrik mavisi veri paketleri merkezden birimlere doğru sürekli akar; yazı yazarken hızlanır, ajan yanıt hazırlarken (`body.thinking`) yüksek hıza çıkar ve birimlerden merkeze geri dönüş ışığı akar.

### Yerleşim ve Bileşen Kuralları
- **Header:**
  - Body'den yumuşak, alt çizgisiz dikey gri degrade ile ayrılır.
  - **Sol:** `sefacan.tr` logosu (`1.75rem`, `.tr` kısmı `#9b9b9b`).
  - **Sağ:** Pill (`border-radius: 999px`) buton grupları — `E-posta` (`mailto:mail@sefacan.tr`), `LinkedIn`, `GitHub` ve beyaz dolgulu dış bağlantı stilinde `Blog` (`https://kh.sefacan.tr`).
  - `Hakkımda`, `Projeler`, `İletişim` butonları header'da **yer almaz**.
- **Merkez Sohbet Kutusu (`.chat-core`):**
  - İlk açılışta üstten ve alttan basık, ince ve minimal pill formundadır (`border-radius: 999px`, `34px` gönder butonu).
  - Sohbet başlayınca `20px` köşeli mesaj kartına dönüşür; üst çubukta **`Hızlı sorular`** (toggle) ve **`Sohbeti temizle`** butonları yer alır.
  - **Ethernet Aktivite LED'i (`.dot`):** "Ajan çevrimiçi" yanındaki elektrik mavisi LED, anakart RJ45 aktivite ışığı gibi JS döngüsüyle düzensiz hızlı aralıklarla (normalde 55–195 ms, ajan çalışırken 35–95 ms) yanıp söner.
- **Hızlı Soru Kartları (`.sugg`):**
  - Sohbet kutusuyla tam hizalı (`540px`), **2x2 simetrik modern kart ızgarası** (solunda minimalist SVG ikon, kısa soru cümlesi, hover'da beliren yön oku).
  - Sohbet başlayınca gizlenir; üstteki **"Hızlı sorular"** butonuyla istenildiğinde tekrar açılıp kapanabilir veya **"Sohbeti temizle"** ile başlangıç görünümüne döner.
- **Sağ Kayar Panel (`.drawer`):**
  - Genişlik `520px` — açıldığında sohbeti kaybetmeden sağda açılır ve header'daki sağ buton grubunu (E-posta dahil) tamamen altına alır.
  - Footer veya kartlardaki aynı bağlantıya tekrar tıklandığında panel doğrudan kapanır (toggle davranışı).
- **Footer:**
  - 3 sütunlu sade alt bilgi:
    - Sol: `© 2026 Sefa Can. · mail@sefacan.tr`
    - Orta: `Gizlilik ve KVKK`, `Çerez tercihleri`, `Erişilebilirlik`, `Yapay zeka bildirimi` (sağ panelde toggle açılır)
    - Sağ: `Ajan yanıtları yapay zekayla üretilir ve hatalı olabilir.`

---

## 3. Yapay Zeka Ajanı ve Maliyet Mimarisi

### Hızlı Sorular = Sıfır API Maliyeti
- 2x2 hızlı soru kartlarındaki sabit sorular (`Özgeçmişini özetle`, `Projelerini göster`, `Hangi teknolojileri biliyor?`, `Nasıl iletişime geçerim?`) **asla LLM API'sine istek atmaz**. Doğrudan istemci tarafındaki yerel/hazır veriden (`QUICK_ANSWERS`) anlık yanıtlanır.
- LLM API yalnızca ziyaretçinin kendi yazdığı **serbest/özgün sorularda** çağrılır.

### Kişisel Bilgi Bankası (Planlanan)
- Ajan yalnızca Sefa Can hakkında tanımlanan yapılandırılmış bilgi bankasından (Markdown/JSON: biyografi, eğitim, deneyim, projeler, yetkinlikler, SSS) beslenecektir.
- Bilmediği veya kapsam dışı konularda halüsinasyon üretmeden nazikçe `mail@sefacan.tr` / iletişim kanallarına yönlendirecektir.

### Backend / Serverless Katmanı (Uygulandı)
- API anahtarları ve kişisel ajan profili **kesinlikle frontend/public kodda bulunmaz**; Cloudflare Workers üzerinde `GEMINI_API_KEY` (Secret) ve `PROFILE_KV` (Cloudflare KV Namespace, `agent_profile` anahtarı — 25 MB'a kadar; fallback olarak `AGENT_PROFILE` secret) kullanılır.
- Cloudflare Workers + Static Assets (`wrangler.jsonc` & `src/worker.js`) üzerinden statik dosyaları yalnızca `public/` klasöründen sunar ve `/api/chat` isteklerini Google Gemini API (`gemini-3.5-flash-lite`) ile işler.

---

## 4. Güvenlik Kuralları (Zorunlu)

### İstemci Tarafı (Uygulandı)
- **Sıfır `innerHTML` (XSS Koruması):** Kullanıcı girdisi, ajan yanıtları ve dinamik kartlar asla `innerHTML` ile basılmaz; yalnızca `document.createElement` ve `textContent` kullanılır.
- **URL Doğrulama:** Tüm dinamik harici bağlantılar `isSafeExternalUrl()` ile yalnızca `https:`, `http:` ve `mailto:` protokollerine izin verecek şekilde doğrulanır ve `noopener,noreferrer` ile açılır.
- **CSP & Referrer:** `<head>` içinde sıkı `Content-Security-Policy` (`object-src 'none'`, `base-uri 'self'`, `form-action 'self'`) ve `strict-origin-when-cross-origin` referrer politikası korunur.
- **Girdi Temizleme ve Sınırlar (`SECURITY_LIMITS`):**
  - Maksimum **500 karakter** (`maxlength="500"` + JS zorunlu kırpma) ve **6 satır**.
  - Null byte (`\u0000`), gizli kontrol karakterleri ve Unicode BiDi spoofing karakterleri temizlenir (`sanitizeUserInput`).
  - Gönderimler arası `1.2 sn` cooldown, eşzamanlı istek kilidi (`isBusy`) ve oturum başına **30 mesaj** sınırı.

### Sunucu Tarafı (Uygulandı — `functions/api/chat.js` & `_headers`)
- İstemci tarafındaki karakter (500), satır (6) ve girdi temizleme kuralları sunucu tarafında da doğrulanır.
- IP bazlı rate limiting (`CF-Connecting-IP`, 12 istek/dk), Origin/CORS kısıtlaması (`sefacan.tr`, `*.pages.dev`, `localhost`), `x-goog-api-key` header izolasyonu, prompt injection korumalı sistem talimatı ve HTTP güvenlik başlıkları (`_headers`) uygulanmıştır.

---

## 5. Proje Klasör Yapısı
```text
c:\Apps\sefacan.tr\
├── AGENTS.md                   # Yapay zeka ajanları için proje & tasarım kuralları (bu dosya)
├── README.md                   # İnsanlar/ziyaretçiler için proje tanıtımı ve kurulum rehberi
├── wrangler.jsonc              # Cloudflare Workers + Static Assets yapılandırması
├── src/
│   └── worker.js               # Cloudflare Worker (Static Assets + /api/chat Gemini proxy + güvenlik)
├── public/                     # Yalnızca canlıda yayınlanan statik dosyalar
│   ├── index.html              # Ana arayüz (tasarım + SEO/OG + güvenlik + hazır yanıtlar + /api/chat)
│   ├── favicon.svg             # Minimalist logo SVG favicon
│   ├── robots.txt              # Arama motoru yönlendirme kuralları
│   ├── _headers                # HTTP güvenlik başlıkları (HSTS, CSP, X-Frame-Options)
│   └── assets/
│       └── motherboard-city.jpg # Monokrom anakart makro arka plan görseli
├── backups/
│   └── index-v1.html           # Eski sohbet kutusu boyutu yedeği (yayınlanmaz)
├── .dev.vars.example           # Lokal geliştirme ortam değişkenleri şablonu
└── .gitignore                  # .env, .dev.vars, knowledge/, .wrangler/ filtreleri
```

---

## 6. Yol Haritası
- [x] **Faz 1 — Tasarım & Arayüz Prototipi:** Minimalist siyah-gri tema, anakart arka planı, işlemci mimarisi SVG, elektrik mavisi veri akışı, 2x2 hızlı soru kartları, sağ drawer, footer ve istemci güvenliği.
- [x] **Faz 2 — Kişisel Bilgi Bankası:** Sefa Can Çelik'in gerçek özgeçmiş, eğitim, Erasmus+, deneyim, 6 proje, sertifika ve sosyal profil (`linkedin.com/in/csefacan`, `github.com/csefacan`) verileri `knowledge/sefa-profile.md`, 2x2 hazır hızlı soru yanıtları ve sağ panellere eklendi.
- [x] **Faz 3 — Yapay Zeka Backend Entegrasyonu:** Cloudflare Pages Function (`functions/api/chat.js`), Google Gemini API (`gemini-3.5-flash-lite`) bağlantısı, IP bazlı rate limiting, CORS kısıtlaması, prompt injection koruması ve `_headers` güvenlik başlıkları tamamlandı.
- [x] **Faz 4 — Test ve Yayınlama:** GitHub (`csefacan/sefacan.tr`) + Cloudflare Workers + Static Assets canlı yayını, `sefacan.tr` özel alan adı, HTTP güvenlik başlıkları ve canlı API + güvenlik testleri tamamlandı.
