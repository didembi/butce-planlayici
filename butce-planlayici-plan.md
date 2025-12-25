# 💰 Bütçe Planlayıcı Web Uygulaması - Geliştirme Planı

## 📋 Proje Özeti

Kullanıcıların gelir ve giderlerini takip edebileceği, bütçe hedefleri belirleyebileceği ve finansal durumlarını görselleştirebileceği modern bir web uygulaması.

---

## 🛠️ Teknoloji Seçenekleri

### Frontend

| Teknoloji | Avantajları | Zorluk Seviyesi |
|-----------|-------------|-----------------|
| **React** | Geniş ekosistem, iş bulma kolaylığı | Orta |
| **Vue.js** | Öğrenmesi kolay, Türkçe kaynak çok | Kolay-Orta |
| **Next.js** | SEO dostu, full-stack yapılabilir | Orta-Zor |
| **Svelte** | Hızlı, az kod | Orta |

**Önerim:** Başlangıç için **React + Vite** veya **Next.js**

### Backend

| Teknoloji | Avantajları | Zorluk Seviyesi |
|-----------|-------------|-----------------|
| **Node.js + Express** | JavaScript ile devam, hızlı geliştirme | Kolay-Orta |
| **Next.js API Routes** | Frontend ile entegre, tek proje | Orta |
| **Python + FastAPI** | Hızlı, modern | Orta |
| **Firebase** | Backend yazmadan çalışır | Kolay |
| **Supabase** | Açık kaynak Firebase alternatifi | Kolay |

**Önerim:** Hızlı başlangıç için **Supabase** veya **Firebase**, öğrenmek için **Node.js + Express**

### Veritabanı

| Teknoloji | Avantajları | Kullanım |
|-----------|-------------|----------|
| **PostgreSQL** | Güçlü, ücretsiz | Supabase ile birlikte |
| **MongoDB** | Esnek yapı, JSON benzeri | Atlas ile ücretsiz |
| **Firebase Firestore** | Gerçek zamanlı, kolay | Firebase ekosistemi |
| **PlanetScale** | MySQL, serverless | Ücretsiz tier var |

### UI Kütüphaneleri

- **Tailwind CSS** - Hızlı, özelleştirilebilir
- **shadcn/ui** - Modern, hazır bileşenler
- **Chakra UI** - Kolay kullanım
- **Material UI** - Google tasarım dili

### Grafik/Görselleştirme

- **Recharts** - React için basit
- **Chart.js** - Popüler, çok yönlü
- **ApexCharts** - Güzel grafikler

---

## 🚀 Yayınlama (Deployment) Seçenekleri

### Ücretsiz Seçenekler

| Platform | Özellikler | Limitler |
|----------|------------|----------|
| **Vercel** | Next.js için ideal, otomatik deploy | Ticari olmayan kullanım ücretsiz |
| **Netlify** | Kolay kullanım, form desteği | 100GB bant genişliği/ay |
| **Railway** | Backend + DB birlikte | $5 kredi/ay |
| **Render** | Full-stack uygulamalar | Ücretsiz tier mevcut |
| **Cloudflare Pages** | Çok hızlı, global CDN | Sınırsız bant genişliği |

### Veritabanı Hosting

| Platform | Ücretsiz Tier |
|----------|---------------|
| **Supabase** | 500MB DB, 2 proje |
| **Firebase** | 1GB storage, 50K okuma/gün |
| **MongoDB Atlas** | 512MB storage |
| **PlanetScale** | 5GB storage |

**Önerim:** **Vercel** (frontend) + **Supabase** (backend + DB) kombinasyonu

---

## 📱 Temel Özellikler

### MVP (Minimum Viable Product)

1. **Kullanıcı Yönetimi**
   - Kayıt/Giriş (email veya Google)
   - Profil ayarları

2. **Gelir/Gider Takibi**
   - İşlem ekleme/düzenleme/silme
   - Kategori sistemi
   - Tarih bazlı filtreleme

3. **Bütçe Oluşturma**
   - Aylık bütçe limitleri
   - Kategori bazlı bütçeler

4. **Dashboard**
   - Özet görünüm
   - Basit grafikler
   - Son işlemler

### İleri Seviye Özellikler

- Tekrarlayan işlemler
- Bütçe uyarıları/bildirimleri
- Raporlar ve analizler
- Veri dışa aktarma (CSV/PDF)
- Çoklu para birimi desteği
- Karanlık mod

---

## 📅 Geliştirme Zaman Çizelgesi

### Hafta 1-2: Temel Kurulum
- [ ] Proje yapısı oluşturma
- [ ] Authentication sistemi
- [ ] Veritabanı şeması tasarımı
- [ ] Temel UI bileşenleri

### Hafta 3-4: Core Özellikler
- [ ] İşlem CRUD operasyonları
- [ ] Kategori yönetimi
- [ ] Liste ve filtreleme

### Hafta 5-6: Dashboard ve Grafikler
- [ ] Özet istatistikler
- [ ] Grafik entegrasyonu
- [ ] Bütçe takip sistemi

### Hafta 7-8: Polish ve Deploy
- [ ] Responsive tasarım
- [ ] Hata düzeltmeleri
- [ ] Performance optimizasyonu
- [ ] Production'a deploy

---

## 💡 Önerilen Teknoloji Stack'i

### Başlangıç Seviyesi İçin
```
Frontend: React + Vite + Tailwind CSS
Backend:  Supabase (Auth + Database + API)
Deploy:   Vercel
```

### Orta Seviye İçin
```
Frontend: Next.js + Tailwind CSS + shadcn/ui
Backend:  Next.js API Routes + Prisma
Database: PostgreSQL (Supabase veya Railway)
Deploy:   Vercel
```

### İleri Seviye İçin
```
Frontend: Next.js + TypeScript + Tailwind
Backend:  Node.js + Express + TypeScript
Database: PostgreSQL + Redis (cache)
Deploy:   AWS/GCP/Azure
```

---

## 📚 Faydalı Kaynaklar

### Türkçe Kaynaklar
- Prototurk YouTube kanalı
- Tayfun Erbilen kursları
- Mehmet Pekcan Next.js dersleri

### İngilizce Kaynaklar
- freeCodeCamp
- The Odin Project
- Full Stack Open (Helsinki Üniversitesi)

### Dokümantasyonlar
- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## ✅ Başlangıç Adımları

1. **Node.js** kur (nodejs.org)
2. **VS Code** kur ve eklentileri yükle
3. **Git** ve **GitHub** hesabı oluştur
4. Şu komutu çalıştır:
   ```bash
   npx create-next-app@latest butce-planlayici
   ```
5. Supabase'de ücretsiz proje oluştur
6. Kodlamaya başla! 🚀

---

## 📊 Veritabanı Şeması Önerisi

```sql
-- Kullanıcılar (Supabase Auth ile otomatik)

-- Kategoriler
categories (
  id, user_id, name, type (income/expense), 
  color, icon, created_at
)

-- İşlemler
transactions (
  id, user_id, category_id, amount, 
  description, date, type, created_at
)

-- Bütçeler
budgets (
  id, user_id, category_id, amount, 
  month, year, created_at
)
```

---

**Son Not:** Başlangıç için mükemmel olmaya çalışma, önce çalışan bir şey yap, sonra geliştir! 💪
