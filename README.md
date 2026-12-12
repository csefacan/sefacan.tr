# sefacan.tr — Kişisel Yapay Zeka Ajanı & Etkileşimli Portföy

**sefacan.tr**, Sefa Can Çelik'in (Network Systems & Backend Engineer) etkileşimli kişisel web sitesidir. Ziyaretçiler, işverenler ve teknik liderler uzun özgeçmişler okumak yerine doğrudan site üzerindeki yapay zeka ajanına sorular sorarak özgeçmiş, projeler, teknik yetkinlikler ve iletişim bilgileri hakkında anında bilgi alabilir.

## Öne Çıkan Özellikler
- **Sohbet Odaklı Arayüz:** Açılışta doğrudan sohbet kutusu ve 2x2 hızlı soru kartları; detaylar sohbeti kaybetmeden sağdan açılan panelde (drawer) sunulur.
- **Sıfır Maliyetli Hızlı Sorular:** En sık sorulan 4 temel soru (özgeçmiş, projeler, teknolojiler, iletişim) LLM API'sine istek atmadan yerel önbellekten anlık yanıtlanır; Gemini API yalnızca serbest sorularda çağrılır.
- **Dinamik İşlemci Mimarisi Görselleştirmesi:** Sohbet kutusundan donanım birimlerine (`NPU CORE`, `ALU/FPU`, `L1/L2/L3 CACHE`, `CONTROL UNIT`, `DDR5 RAM`, `NVMe KB`) akan elektrik mavisi veri ışıkları, anakart makro arka planı ve Ethernet aktivite LED'i.
- **Çok Katmanlı Güvenlik:**
  - İstemci tarafında sıfır `innerHTML` (XSS koruması), URL protokol doğrulaması, CSP & Referrer politikası, 500 karakter / 6 satır sınırı ve gönderim cooldown'u.
  - Sunucu tarafında (`functions/api/chat.js`) `x-goog-api-key` secret izolasyonu, Origin/CORS kısıtlaması, IP bazlı rate limiting, girdi temizliği, prompt injection koruması ve HTTP güvenlik başlıkları (`_headers`).

## Teknoloji Yığını
- **Frontend:** Saf HTML5, CSS3, Vanilla JavaScript & Dinamik SVG (`public/`, sıfır harici framework/bağımlılık)
- **Backend / Edge:** Cloudflare Workers + Static Assets (`src/worker.js` & `wrangler.jsonc`)
- **Yapay Zeka:** Google Gemini API (`gemini-3.5-flash-lite`)
- **Hosting & DNS:** Cloudflare Workers

## Lokal Geliştirme ve Test
1. `.dev.vars.example` dosyasını `.dev.vars` olarak kopyalayın (Git tarafından yok sayılır) ve kendi değerlerinizi girin:
   ```env
   GEMINI_API_KEY=your_google_ai_studio_api_key
   AGENT_PROFILE="Ad Soyad, eğitim, deneyim, projeler ve teknik yetkinlik bilgilerinizi buraya yazın..."
   ```
2. Cloudflare Workers lokal sunucusunu başlatın:
   ```bash
   npx wrangler dev --port 8788
   ```
3. Tarayıcıda `http://localhost:8788` adresini açın.

## Canlı Yayın (Cloudflare Workers)
- **Deploy command:** `npx wrangler deploy`
- **Static Assets:** `./public` (yalnızca herkese açık dosyalar yayınlanır)
- **Variables and Secrets (Secret):**
  - `GEMINI_API_KEY` — Google AI Studio API anahtarı
  - `AGENT_PROFILE` — Ajanın sizi tanıtacağı kişisel bilgi bankası metni (Public repoda gizli tutulur)
  - `GEMINI_MODEL` *(opsiyonel)* — Varsayılan `gemini-3.5-flash-lite`

## İletişim
- **E-posta:** mail@sefacan.tr
- **LinkedIn:** [linkedin.com/in/csefacan](https://www.linkedin.com/in/csefacan/)
- **GitHub:** [github.com/csefacan](https://github.com/csefacan)
- **Blog / Bilgi Tabanı:** [kh.sefacan.tr](https://kh.sefacan.tr)
