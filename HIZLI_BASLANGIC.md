# 🚀 Hızlı Başlangıç Rehberi

## Projeyi Çalıştırma

### 1. Docker Container'ları Başlatın

```bash
docker-compose -f docker-compose.dev.yml up -d
```

Bu komut:
- Backend API'yi `http://localhost:8000` adresinde başlatır
- Frontend uygulamayı `http://localhost:5173` adresinde başlatır
- SQLite veritabanını oluşturur

### 2. Uygulamaya Erişin

Tarayıcınızda şu adresi açın: **http://localhost:5173**

### 3. Container'ları Durdurun

```bash
docker-compose -f docker-compose.dev.yml down
```

## Uygulamayı Kullanma

### 1. Kategori Oluşturma

1. "Kategoriler" bölümünde **"+ Yeni Kategori"** butonuna tıklayın
2. Kategori bilgilerini girin:
   - **Ad**: Kategori adı (örn: "Maaş", "Market", "Kira")
   - **Tip**: Gelir veya Gider
   - **Renk**: Kategori rengi
   - **İkon**: Emoji (örn: 💰, 🛒, 🏠)
3. **"Oluştur"** butonuna tıklayın

### 2. İşlem Ekleme

1. "İşlemler" bölümünde **"+ Yeni İşlem"** butonuna tıklayın
2. İşlem bilgilerini girin:
   - **Kategori**: Daha önce oluşturduğunuz bir kategori seçin
   - **Miktar**: Para miktarı (₺)
   - **Açıklama**: İsteğe bağlı açıklama
   - **Tarih**: İşlem tarihi
   - **Tip**: Gelir veya Gider
3. **"Oluştur"** butonuna tıklayın

### 3. İşlem Düzenleme

1. İşlemler tablosunda düzenlemek istediğiniz işlemin **"Düzenle"** butonuna tıklayın
2. Bilgileri güncelleyin
3. **"Güncelle"** butonuna tıklayın

### 4. Filtreleme

"Filtreler" bölümünde:
- **Kategori**: Belirli bir kategoriye göre filtreleyin
- **Tip**: Sadece gelir veya gider göster
- **Başlangıç/Bitiş Tarihi**: Tarih aralığına göre filtreleyin

Filtreleri temizlemek için **"Filtreleri Temizle"** butonunu kullanın.

## Özellikler

### ✅ Dashboard
- **Toplam Gelir**: Tüm gelirlerinizin toplamı
- **Toplam Gider**: Tüm giderlerinizin toplamı
- **Bakiye**: Gelir - Gider farkı (yeşil = pozitif, kırmızı = negatif)

### ✅ Grafik Görselleştirme
- Gelir ve gider karşılaştırma grafiği
- Görsel olarak harcamalarınızı takip edin

### ✅ Kategori Yönetimi
- Özelleştirilebilir kategoriler
- Emoji ve renk desteği
- Gelir/Gider ayrımı

### ✅ İşlem Yönetimi
- İşlem ekleme, düzenleme, silme
- Tarih bazlı kayıt
- Detaylı açıklama ekleme

### ✅ Filtreleme
- Kategori bazlı filtreleme
- Tarih aralığı filtreleme
- Gelir/Gider tip filtreleme

## API Dokümantasyonu

Backend API dokümantasyonuna erişmek için: **http://localhost:8000/docs**

Bu sayfada:
- Tüm API endpoint'lerini görebilirsiniz
- API'yi test edebilirsiniz
- Request/Response şemalarını inceleyebilirsiniz

## Sorun Giderme

### Container'lar başlamıyor

```bash
# Container'ları durdurun
docker-compose -f docker-compose.dev.yml down

# Volume'ları temizleyin ve yeniden başlatın
docker-compose -f docker-compose.dev.yml down -v
docker-compose -f docker-compose.dev.yml up --build -d
```

### Frontend backend'e bağlanamıyor

1. Backend'in çalıştığından emin olun:
   ```bash
   curl http://localhost:8000/health
   ```
   Response: `{"status":"healthy"}`

2. Container loglarını kontrol edin:
   ```bash
   docker-compose -f docker-compose.dev.yml logs backend
   docker-compose -f docker-compose.dev.yml logs frontend
   ```

### Port çakışması

Eğer 5173 veya 8000 portları kullanılıyorsa, `.env` dosyasında portları değiştirin:

```env
BACKEND_PORT=8001
FRONTEND_PORT=5174
```

Sonra container'ları yeniden başlatın.

## Veritabanını Sıfırlama

Tüm verileri silmek ve sıfırdan başlamak için:

```bash
docker-compose -f docker-compose.dev.yml down -v
docker-compose -f docker-compose.dev.yml up -d
```

## Faydalı Komutlar

```bash
# Container durumunu kontrol et
docker-compose -f docker-compose.dev.yml ps

# Logları canlı izle
docker-compose -f docker-compose.dev.yml logs -f

# Sadece backend logları
docker-compose -f docker-compose.dev.yml logs -f backend

# Sadece frontend logları
docker-compose -f docker-compose.dev.yml logs -f frontend

# Container'lara bağlan (debugging için)
docker exec -it butce-backend-dev bash
docker exec -it butce-frontend-dev sh
```

## Production Deployment

Production ortamında çalıştırmak için:

```bash
docker-compose -f docker-compose.prod.yml up -d
```

Production'da frontend Nginx ile serve edilir ve **http://localhost** adresinden erişilir.

---

**İyi kullanımlar! 💰✨**
