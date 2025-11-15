# 🗄️ Veritabanı Görüntüleme Rehberi

MongoDB'deki verilerinizi görüntülemenin farklı yolları.

## 1️⃣ MongoDB Atlas (Web Arayüzü) ⭐ ÖNERİLEN

En kullanıcı dostu ve profesyonel yöntem.

### Adımlar:

1. [MongoDB Atlas](https://cloud.mongodb.com) adresine gidin
2. Hesabınıza giriş yapın
3. Sol menüden **"Database"** seçin
4. Cluster'ınızın yanındaki **"Browse Collections"** butonuna tıklayın
5. **"dietitian-app"** veritabanını seçin

### Göreceğiniz Collections:

| Collection | Açıklama | İçerik |
|------------|----------|--------|
| 📁 **users** | Kullanıcılar | Email, isim, rol, şifre (hash'li) |
| 📁 **menus** | Menüler | Haftalık yemek planları, öğünler |
| 📁 **recipes** | Tarifler | Malzemeler, talimatlar, besin değerleri |
| 📁 **articles** | Makaleler | Blog yazıları, içerik |
| 📁 **chathistories** | Chat Geçmişi | Kullanıcı-bot konuşmaları |

### Özellikler:
- ✅ Verileri görüntüleme
- ✅ Filtreleme ve arama
- ✅ Düzenleme ve silme
- ✅ Yeni doküman ekleme
- ✅ İndexleri görüntüleme

---

## 2️⃣ Uygulama İçi Debug Sayfası (Geliştirme)

Development ortamında çalışan özel sayfalar.

### 📊 Database Debug Sayfası

Tüm verileri görsel olarak görüntüleyin:

```
http://localhost:3000/debug/database
```

**Özellikler:**
- Tüm collections'ları tek sayfada görüntüleme
- Tab'ler arası geçiş
- Otomatik yenileme
- JSON formatında veri görüntüleme

### 🔍 API Endpoint (Ham Veri)

JSON formatında tüm verileri alın:

```
http://localhost:3000/api/debug/collections
```

**Kullanım:**
- Postman ile test
- Curl ile veri çekme
- Programatik erişim

---

## 3️⃣ MongoDB Compass (Desktop Uygulama)

Profesyonel MongoDB GUI istemcisi.

### Kurulum:

1. [MongoDB Compass'ı İndirin](https://www.mongodb.com/try/download/compass)
2. Uygulamayı yükleyin ve açın
3. Connection string'inizi yapıştırın:
   ```
   mongodb+srv://kullaniciadi:sifre@cluster0.xxxxx.mongodb.net/
   ```
4. **Connect** butonuna tıklayın

### Özellikler:
- ✅ Gelişmiş sorgu editörü
- ✅ Aggregation pipeline builder
- ✅ Index yönetimi
- ✅ Schema analizi
- ✅ Performans metrikleri

---

## 4️⃣ VS Code Extension

VS Code içinden veritabanınızı yönetin.

### Kurulum:

1. VS Code'da Extensions'a gidin (⇧⌘X)
2. **"MongoDB for VS Code"** arayın
3. Microsoft tarafından yapılan extension'ı yükleyin
4. Sol sidebar'da MongoDB ikonuna tıklayın
5. Connection string ekleyin

### Özellikler:
- ✅ VS Code içinde çalışır
- ✅ Hızlı sorgu çalıştırma
- ✅ Playground desteği
- ✅ IntelliSense desteği

---

## 5️⃣ Terminal (Mongo Shell)

Komut satırından veritabanına erişim.

### Mongosh Kurulumu:

```bash
brew install mongosh
```

### Bağlanma:

```bash
mongosh "mongodb+srv://kullaniciadi:sifre@cluster0.xxxxx.mongodb.net/dietitian-app"
```

### Temel Komutlar:

```javascript
// Veritabanını seç
use dietitian-app

// Kullanıcıları listele
db.users.find().pretty()

// Kullanıcı sayısı
db.users.countDocuments()

// Sadece diyetisyenleri göster
db.users.find({ role: "dietitian" }).pretty()

// Menüleri listele
db.menus.find().pretty()

// Tarifleri listele
db.recipes.find().pretty()

// Makaleleri listele
db.articles.find().pretty()
```

---

## 📊 Hızlı Komutlar

### Mevcut Verileri Görüntüleme

**Tarayıcıda:**
```
http://localhost:3000/debug/database
```

**API'den:**
```bash
curl http://localhost:3000/api/debug/collections | json_pp
```

### Veri Sayılarını Kontrol Etme

```
http://localhost:3000/api/test-db
```

---

## 🔒 Güvenlik Notları

### ⚠️ ÖNEMLİ

1. **Debug sayfaları sadece development'ta çalışır**
   - Production'da otomatik olarak 403 hatası verir
   - `NODE_ENV=production` olduğunda erişilemez

2. **Connection string'i paylaşmayın**
   - Şifrenizi içerir
   - Public repo'lara commit etmeyin

3. **Production'da IP whitelist kullanın**
   - "Allow from anywhere" sadece development için

4. **Şifreler hash'lenmiş olarak saklanır**
   - `users` collection'ında düz şifre yok
   - bcrypt ile şifrelenmiş

---

## 🎯 Önerilen Kullanım

### Geliştirme Sırasında:
1. **İlk tercih:** Uygulama içi debug sayfası (`/debug/database`)
2. **Hızlı kontrol:** MongoDB Atlas web arayüzü
3. **Detaylı analiz:** MongoDB Compass

### Production'da:
1. **Sadece:** MongoDB Atlas web arayüzü
2. **Monitoring:** Atlas Charts ve Metrics
3. **Backup:** Otomatik Atlas backups

---

## 📚 Ek Kaynaklar

- [MongoDB Atlas Dökümanları](https://docs.atlas.mongodb.com/)
- [MongoDB Compass Rehberi](https://docs.mongodb.com/compass/)
- [Mongosh Dökümanları](https://docs.mongodb.com/mongodb-shell/)

---

## 🆘 Sorun Giderme

### Debug sayfası açılmıyor

**Çözüm:**
```bash
# Sunucunun çalıştığından emin olun
npm run dev

# Tarayıcıda şu adresi açın
http://localhost:3000/debug/database
```

### "403 Forbidden" hatası

**Çözüm:**
- Development modunda olduğunuzdan emin olun
- `NODE_ENV=development` olmalı

### Connection hatası

**Çözüm:**
- `.env.local` dosyasında MONGODB_URI'yi kontrol edin
- MongoDB Atlas'ta IP whitelist ayarlarını kontrol edin
- Şifrede özel karakterler varsa URL encode edin

---

**Not:** Bu rehber development ortamı için hazırlanmıştır. Production için ek güvenlik önlemleri gerekebilir.

