# Bütçe Planlayıcı

Gelir ve giderlerinizi takip edebileceğiniz, bütçe hedefleri belirleyebileceğiniz modern bir web uygulaması.

## Teknolojiler

- **Backend**: FastAPI (Python)
- **Frontend**: React + Vite
- **Veritabanı**: SQLite (geliştirme için)
- **Container**: Docker & Docker Compose

## Proje Yapısı

```
ai_first_app/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── routers/        # API endpoint'leri
│   │   ├── models.py       # Veritabanı modelleri
│   │   ├── schemas.py      # Pydantic şemaları
│   │   ├── crud.py         # CRUD operasyonları
│   │   ├── database.py     # Veritabanı bağlantısı
│   │   └── main.py         # FastAPI uygulaması
│   ├── Dockerfile          # Production Dockerfile
│   └── Dockerfile.dev      # Development Dockerfile
│
├── frontend/               # React frontend
│   ├── src/
│   │   ├── App.jsx        # Ana uygulama
│   │   ├── main.jsx       # React entry point
│   │   └── index.css      # Stil dosyası
│   ├── Dockerfile         # Production Dockerfile
│   └── Dockerfile.dev     # Development Dockerfile
│
├── docker-compose.dev.yml  # Development ortamı
├── docker-compose.prod.yml # Production ortamı
├── .env                    # Ortam değişkenleri
└── .env.example           # Örnek ortam değişkenleri
```

## Gereksinimler

- Docker Desktop (Windows/Mac) veya Docker Engine (Linux)
- Docker Compose

## Kurulum

### 1. Projeyi Klonlayın veya İndirin

```bash
cd ai_first_app
```

### 2. Ortam Değişkenlerini Ayarlayın

`.env.example` dosyası zaten `.env` olarak kopyalanmış durumda. İsterseniz değişkenleri özelleştirebilirsiniz.

## Kullanım

### Development Ortamı (Önerilen)

Hot-reload özelliği ile geliştirme yapabilirsiniz:

```bash
# Servisleri başlat
docker-compose -f docker-compose.dev.yml up -d

# Logları izle
docker-compose -f docker-compose.dev.yml logs -f

# Servisleri durdur
docker-compose -f docker-compose.dev.yml down
```

**Erişim:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Production Ortamı

Optimize edilmiş production build'i:

```bash
# Servisleri başlat
docker-compose -f docker-compose.prod.yml up -d

# Logları izle
docker-compose -f docker-compose.prod.yml logs -f

# Servisleri durdur
docker-compose -f docker-compose.prod.yml down
```

**Erişim:**
- Frontend: http://localhost
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Volume'ları Temizleme

Veritabanını sıfırlamak için:

```bash
# Development
docker-compose -f docker-compose.dev.yml down -v

# Production
docker-compose -f docker-compose.prod.yml down -v
```

## API Endpoint'leri

### Kategoriler
- `GET /api/categories` - Tüm kategorileri listele
- `POST /api/categories` - Yeni kategori oluştur
- `GET /api/categories/{id}` - Kategori detayı
- `PUT /api/categories/{id}` - Kategori güncelle
- `DELETE /api/categories/{id}` - Kategori sil

### İşlemler
- `GET /api/transactions` - Tüm işlemleri listele (filtreleme destekli)
- `POST /api/transactions` - Yeni işlem oluştur
- `GET /api/transactions/{id}` - İşlem detayı
- `PUT /api/transactions/{id}` - İşlem güncelle
- `DELETE /api/transactions/{id}` - İşlem sil

### Bütçeler
- `GET /api/budgets` - Tüm bütçeleri listele
- `POST /api/budgets` - Yeni bütçe oluştur
- `GET /api/budgets/{id}` - Bütçe detayı
- `PUT /api/budgets/{id}` - Bütçe güncelle
- `DELETE /api/budgets/{id}` - Bütçe sil
- `GET /api/budgets/stats/monthly?month=12&year=2024` - Aylık istatistikler

## Özellikler

- ✅ Gelir/Gider takibi
- ✅ Kategori bazlı organizasyon
- ✅ İşlem ekleme, düzenleme ve silme
- ✅ Gelir/Gider grafiği görselleştirme
- ✅ Tarih, kategori ve tipe göre filtreleme
- ✅ Dashboard ile özet görünüm
- ✅ İyileştirilmiş hata yönetimi
- ✅ Responsive tasarım
- ✅ Docker ile kolay deployment
- Aylık bütçe hedefleri (Backend hazır, UI geliştirilecek)

## Geliştirme

### Backend'i Yerel Olarak Çalıştırma

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend'i Yerel Olarak Çalıştırma

```bash
cd frontend
npm install
npm run dev
```

## Sonraki Adımlar

- [ ] Bütçe yönetimi UI'ı (Backend hazır)
- [ ] Kullanıcı kimlik doğrulama sistemi ekle
- [ ] Gelişmiş grafik ve görselleştirmeler (Recharts/Chart.js)
- [ ] Tekrarlayan işlemler özelliği
- [ ] Bütçe uyarıları ve bildirimler
- [ ] CSV/PDF dışa aktarma
- [ ] Supabase entegrasyonu
- [ ] Çoklu para birimi desteği
- [ ] Karanlık mod
- [ ] İşlem kategorileri için ikonlar

## Lisans

Bu proje eğitim amaçlıdır.
