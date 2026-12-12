# sefacan.tr — Kişisel Web Sitesi ve Yapay Zeka Ajanı Proje Taslağı

## 1. Proje Özeti ve Amaç
**sefacan.tr**, Sefa Can'ın kişisel web sitesi ve etkileşimli portföyü olacaktır. Sitenin merkezinde, Sefa Can hakkında kapsamlı ve güncel bilgilere sahip bir **yapay zeka ajanı** yer alacaktır.

Ziyaretçiler (özellikle işverenler, İK uzmanları, teknik liderler ve iş birliği yapmak isteyen kişiler), uzun özgeçmişler okumak yerine doğrudan yapay zeka ajanına sorular sorarak Sefa Can'ın deneyimleri, projeleri, teknik yetkinlikleri, çalışma tarzı ve iletişim bilgileri hakkında hızlı ve doğru yanıtlar alabileceklerdir.

---

## 2. Hedef Kitle ve Kullanım Senaryoları

### Hedef Kitle
- **İşverenler ve İK Uzmanları:** Uygunluk, deneyim yılı, rol geçmişi, güçlü yönler, çalışma tercihi (uzaktan/hibrit vb.).
- **Teknik Liderler ve Geliştiriciler:** Kullanılan teknolojiler, mimari yaklaşım, tamamlanan projeler ve GitHub çalışmaları.
- **Müşteriler ve İş Ortakları:** Freelance/danışmanlık uygunluğu, uzmanlık alanları ve iletişim kanalları.
- **Genel Ziyaretçiler:** Kısa biyografi, ilgi alanları ve blog yazıları.

### Örnek Ziyaretçi Soruları
- *"Sefa hangi teknolojilerle çalışıyor?"*
- *"Daha önce geliştirdiği en önemli projeler neler?"*
- *"Backend/Frontend/AI tarafında deneyimi nedir?"*
- *"Yeni iş fırsatlarına açık mı, kendisine nasıl ulaşabilirim?"*
- *"CV'sini kısaca özetler misin?"*

---

## 3. Temel Özellikler

### A. Yapay Zeka Ajanı (Merkez Özellik)
- **Doğal Dil Sohbeti:** Ziyaretçilerin serbestçe yazdığı Türkçe (ve isteğe bağlı İngilizce) sorulara akıcı ve tutarlı yanıtlar.
- **Hazır Soru Chipleri (API'siz, Anlık Yanıt):** Ziyaretçiyi yönlendirmek için sunulan hızlı soru chipleri (*"Özgeçmişini özetle"*, *"Hangi projeler üzerinde çalıştı?"*, *"Hangi teknolojileri biliyor?"*, *"Onunla nasıl iletişime geçerim?"*) **yapay zeka API'sine bağlanmadan** doğrudan yerel/hazır veriden anlık (0 maliyet, 0 gecikme) olarak yanıtlanır. LLM API yalnızca ziyaretçinin kendi yazdığı serbest sorularda devreye girer.
- **Bilgi Sınırları ve Doğruluk:** Ajan yalnızca tanımlı kişisel bilgi bankasına dayanarak konuşur; bilmediği veya özel konularda uydurma (halüsinasyon) yapmadan nazikçe iletişim kanallarına yönlendirir.
- **Ajan Kişiliği (Persona):** Profesyonel, samimi, net ve gereksiz uzatmalardan kaçınan bir üslup.

### B. Kişisel Bilgi Bankası (Knowledge Base)
Ajanın besleneceği yapılandırılmış içerik seti (kolay güncellenebilir Markdown veya JSON formatında):
- **Hakkımda / Biyografi:** Kısa ve uzun tanıtım, kariyer hedefi.
- **Eğitim ve Sertifikalar:** Okul, bölüm, kurslar, sertifikalar.
- **İş Deneyimi:** Şirketler, roller, sorumluluklar, elde edilen sonuçlar.
- **Projeler:** Proje açıklamaları, kullanılan teknolojiler, canlı linkler ve GitHub bağlantıları.
- **Teknik Yetkinlikler:** Programlama dilleri, framework'ler, araçlar, uzmanlık seviyeleri.
- **Sıkça Sorulan Sorular (SSS):** Çalışma modeli, lokasyon, müsaitlik durumu, iletişim tercihleri.

### C. Site Bileşenleri ve Navigasyon
- **Ana Sayfa (Sohbet Odaklı):** Açılışta sade, odaklanmış bir yapay zeka sohbet ekranı ve tek tıkla **API çağrısı yapmadan** anlık yanıt veren **önerilen hızlı soru chipleri** yer alır.
- **Sohbet İçi Zengin Sunum & Sağ Panel (Drawer):** Hakkımda, Projeler ve İletişim için üst menüde ayrı butonlar bulunmaz; bu sorular doğrudan ajan ve hızlı chipler üzerinden yanıtlanır. Yanıtların içindeki proje/profil/iletişim kartlarına tıklandığında detaylı görünüm **sohbeti kaybetmeden sağda açılan panelde (drawer)** sunulur.
- **Üst Menü (Minimalist):** Solda `sefacan.tr` logosu, sağda yalnızca E-posta, LinkedIn, GitHub ve Blog (`https://kh.sefacan.tr`) bağlantıları.

---

## 4. Teknik Mimari Taslağı

> Not: Aşağıdaki seçenekler tasarım ve bütçe/hosting tercihine göre netleştirilecektir.

### Frontend
- **Seçenek 1:** Saf HTML / CSS / JavaScript — hafif, bağımlılıksız ve hızlı.
- **Seçenek 2:** Modern framework (Next.js, Astro veya Vite + React) — sohbet içi dinamik bileşenler (proje kartları vb.), çoklu sayfa/sekme yapısı ve blog yönetimi için daha uygun.

### Yapay Zeka ve Backend Katmanı
API anahtarlarının tarayıcıda açığa çıkmaması için ince bir backend/serverless katmanı gereklidir:
- **Sunucusuz (Serverless) API Proxy:** Cloudflare Workers, Vercel Functions veya Netlify Functions.
- **LLM Sağlayıcısı:** Gemini API, OpenAI API veya Anthropic Claude API (maliyet, hız ve Türkçe kalitesine göre seçim).
- **Bilgi Besleme Yöntemi:**
  - *Aşama 1 (Önerilen Başlangıç):* Yapılandırılmış Markdown/JSON bilgi bankasının sistem prompt'u (context) içinde doğrudan verilmesi. Kişisel site ölçeğinde hızlı, ucuz ve bakım maliyeti düşüktür.
  - *Aşama 2 (İleri Düzey):* İçerik ve blog yazıları büyürse RAG (vektör arama) mimarisine geçiş.

### Güvenlik ve Maliyet Kontrolü
- **Hazır Chiplerde Sıfır API Maliyeti:** En sık sorulan temel sorular (özgeçmiş, projeler, teknolojiler, iletişim) istemci tarafında hazır veriden yanıtlanır; böylece hem ziyaretçilerin büyük bölümü anlık yanıt alır hem de LLM API kotası korunur.
- **XSS ve DOM Güvenliği (Uygulandı):** Sohbet mesajları ve kart bileşenleri `innerHTML` kullanmadan tamamen `textContent` + güvenli DOM oluşturma ile basılır; harici bağlantılar yalnızca `https:` / `http:` / `mailto:` protokol doğrulamasından (`isSafeExternalUrl`) geçirilerek `noopener,noreferrer` ile açılır; sayfada sıkı `Content-Security-Policy` (CSP) ve `Referrer-Policy` tanımlıdır.
- **Girdi Temizleme ve Sınırlar (Uygulandı):** Maksimum **500 karakter** ve **6 satır** sınırı, görünmez kontrol karakterleri ve Unicode BiDi spoofing temizliği (`sanitizeUserInput`), 1.2 sn gönderim cooldown'u, eşzamanlı istek kilidi (`isBusy`) ve oturum başına 30 mesaj limiti.
- **Sunucu Tarafı Koruma (Backend Aşamasında):** İstemci kontrollerine ek olarak API katmanında IP bazlı rate limiting, sunucu taraflı karakter/girdi doğrulaması, API anahtarı izolasyonu ve prompt injection'a karşı sistem kuralları uygulanacaktır.

---

## 5. Tasarım ve Kullanıcı Deneyimi (Netleştirilenler & Konuşulacaklar)

### Netleştirilen Yönelim
- **Tipografi:** Başlıklarda, logoda ve teknik etiketlerde **Bricolage Grotesque**, gövde metinlerinde **IBM Plex Sans**.
- **Minimalist Siyah/Gri Tema & İşlemci Mimarisi:** Referans alınan monokrom siyah/nötr gri tema (`#000000` / `#111111` / `#9b9b9b` / `#2e2e2e`) üzerinde detaylı PCB/işlemci veri yolları ve donanım birimleri (`NPU`, `ALU/FPU`, `L1/L2/L3 Cache`, `Control Unit`, `DDR5 RAM`, `NVMe KB`) yer alır. Tasarımdaki tek renkli enerji vurgusu, ortadan donanım birimlerine doğru akan **elektrik mavisi (`#00d4ff`)** veri ışığıdır (ayrıca sosyal butonlar hover'da kendi marka renklerine geçer).
- **Header Yapısı (Pill Butonlar):**
  - **Sol:** `sefacan.tr` logosu (`.tr` gri vurgulu).
  - **Sağ:** Yalnızca E-posta, LinkedIn, GitHub (kendi logoları ve hover'da marka renkleri) ve dış bağlantı stilinde `Blog` (`https://kh.sefacan.tr`). Hakkımda/Projeler/İletişim butonları üst menüde yer almaz; bunlar ajan ve hızlı chipler üzerinden yanıtlanır.
- **Footer Yapısı:** 3 sütunlu sade alt bilgi — telif hakkı, yasal/bilgilendirme bağlantıları (`Gizlilik ve KVKK`, `Çerez tercihleri`, `Erişilebilirlik`, `Yapay zeka bildirimi` — tıklandığında sağ panelde açılır) ve yapay zeka sorumluluk notu.
- **Ana Sayfa = Sohbet Deneyimi:** Ziyaretçi girer girmez başlık, sohbet kutusu, çevrimiçi durum satırı ve önerilen hızlı soru chiplerini görür; chipler **API'ye bağlanmadan** yerel hazır veriden anlık yanıt verir, serbest sorular ise yapay zeka ajanına iletilir. Detay kartları tıklandığında sohbeti kaybetmeden sağ panelde açılır.

### Tasarım Aşamasında Netleştirilecekler
1. **Görsel Stil ve Renk Paleti:** Minimalist açık/koyu tema, editöryal/modern SaaS tarzı, tipografi odaklı veya sıcak/kişisel bir atmosfer.
2. **Klasik Bölümlerin Açılış Biçimi:** Ayrı sayfalar/sekmeler mi, yoksa sohbeti bölmeden açılan yan panel (drawer) / modal mı?
3. **Sohbet UX Detayları:** Karşılama başlığı, hızlı soru kartlarının dizilimi, yazıyor (streaming) efekti ve sohbet içi proje/CV kart tasarımı.
4. **Mobil Uyumluluk:** Mobil cihazlarda sohbet, hızlı sorular ve menü düzeni.
5. **Dil Desteği:** Sadece Türkçe mi, yoksa TR / EN dil geçişi (veya kullanıcının yazdığı dilde otomatik yanıt) mı?

---

## 6. Geliştirme Yol Haritası

- [ ] **Faz 1 — Tasarım ve Kapsam Netleştirme:** Görsel kimlik, sayfa akışı ve teknoloji seçimi.
- [ ] **Faz 2 — Kişisel Bilgi Bankasının Hazırlanması:** Sefa Can'a ait bilgilerin yapılandırılması ve ajan kişiliğinin yazılması.
- [ ] **Faz 3 — Arayüz (Frontend) Geliştirme:** Masaüstü ve mobil uyumlu modern arayüzün kodlanması.
- [ ] **Faz 4 — Yapay Zeka Ajanı Entegrasyonu:** Backend proxy, LLM bağlantısı, streaming yanıtlar ve güvenlik limitleri.
- [ ] **Faz 5 — Test ve İyileştirme:** İşveren/ziyaretçi senaryolarıyla ajan yanıtlarının test edilmesi.
- [ ] **Faz 6 — Yayınlama:** `sefacan.tr` alan adına dağıtım (deployment) ve canlı takip.

---

## 7. Tasarım Görüşmesi İçin Açık Sorular
- Nasıl bir görsel tarz ve renk atmosferi hayal ediyorsun? (Örn. ChatGPT/Claude benzeri sade ve temiz, Apple/Linear tarzı şık koyu tema, sıcak/editöryal açık tema vb.)
- Klasik portföy bölümleri (Hakkımda, Projeler, İletişim) ayrı sayfalar/sekmeler olarak mı açılsın, yoksa sohbeti kapatmadan yan panel (drawer) şeklinde mi?
- Hangi yapay zeka modelini/API'sini ve hangi hosting platformunu (Vercel, Cloudflare Pages, kendi sunucun vb.) kullanmayı planlıyorsun?
- Ajan ziyaretçilerle sadece Türkçe mi, yoksa sorulan dile göre Türkçe/İngilizce mi konuşsun?
