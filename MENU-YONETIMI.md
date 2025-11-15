# 📋 Menü Yönetimi Rehberi

Menü sistemi ve yönetim özelliklerinin kullanım kılavuzu.

## 🎯 Özellikler

### Kullanıcılar İçin:
- ✅ Haftalık menüleri görüntüleme
- ✅ Günlük öğünleri inceleme
- ✅ Kalori ve besin değerlerini görme
- ✅ Alerjen uyarılarını kontrol etme
- ✅ Yıldız puanlarını görme

### Diyetisyenler İçin:
- ✅ Yeni menü oluşturma
- ✅ Menü silme
- ✅ Menü düzenleme (yakında)
- ✅ Haftalık plan yapma
- ✅ Öğün ekleme (öğle/akşam)

---

## 📍 Menü Sayfasına Erişim

### Herkes İçin:
```
http://localhost:3000/menu
```

veya Navbar'dan **"Menüler"** linkine tıklayın

### Menü Oluşturma (Sadece Diyetisyen):
```
http://localhost:3000/dietitian/menu/create
```

---

## 👁️ Menü Görüntüleme

### Menü Kartı Yapısı:

```
┌─────────────────────────────────────────┐
│  15 Kasım 2024 Haftası         [🗑️ Sil] │
│  Diyetisyen: Dr. Ayşe Yılmaz            │
├─────────────────────────────────────────┤
│  📅 Pazartesi                           │
│  ├─ 🍽️ Öğle Yemekleri (3)              │
│  │  ├─ Mercimek Çorbası (150 kcal)     │
│  │  ├─ Izgara Tavuk (250 kcal)         │
│  │  └─ Bulgur Pilavı (200 kcal)        │
│  └─ 🌙 Akşam Yemekleri (2)              │
│     ├─ Somon (300 kcal)                 │
│     └─ Salata (100 kcal)                │
└─────────────────────────────────────────┘
```

### Öğün Kartı Bilgileri:

Her öğün kartında:
- 📋 Yemek adı
- 🔥 Kalori değeri
- 📏 Porsiyon bilgisi
- ⭐ Yıldız puanı (varsa)
- ⚠️ Alerjen uyarıları (varsa)

---

## ➕ Yeni Menü Oluşturma

### Adımlar:

1. **Diyetisyen hesabıyla giriş yapın**
   ```
   Email: diyetisyen@example.com
   Şifre: 123456
   ```

2. **Menü oluşturma sayfasına gidin**
   - Menüler sayfasında "➕ Yeni Menü Oluştur" butonuna tıklayın
   - veya `/dietitian/menu/create` adresine gidin

3. **Hafta başlangıç tarihini seçin**
   - Pazartesi tarihi seçin

4. **Günleri ve öğünleri ekleyin**
   - Her gün için öğle ve akşam yemekleri ekleyebilirsiniz
   - Her öğün için:
     - Yemek adı
     - Kalori
     - Porsiyon
     - Alerjenler
     - Puan (1-5)

5. **"Menüyü Kaydet" butonuna tıklayın**

---

## 🗑️ Menü Silme (YENİ!)

### Özellikler:

- ✅ Sadece diyetisyenler silebilir
- ✅ Sadece kendi oluşturdukları menüleri silebilirler
- ✅ Onay dialogu ile güvenli silme
- ✅ Geri alınamaz işlem uyarısı

### Nasıl Silinir?

1. **Menüler sayfasına gidin** (`/menu`)
2. **Silmek istediğiniz menüyü bulun**
3. **Sağ üst köşedeki "🗑️ Sil" butonuna tıklayın**
4. **Onay dialogunda "Tamam" deyin**
5. **Menü silinecek ve sayfa yenilenecek**

### Görünüm:

**Diyetisyen olarak:**
```
┌─────────────────────────────────────┐
│  15 Kasım 2024 Haftası    [🗑️ Sil]  │ ⬅️ Sil butonu görünür
│  Diyetisyen: Dr. Ayşe Yılmaz        │
└─────────────────────────────────────┘
```

**Normal kullanıcı olarak:**
```
┌─────────────────────────────────────┐
│  15 Kasım 2024 Haftası              │ ⬅️ Sil butonu görünmez
│  Diyetisyen: Dr. Ayşe Yılmaz        │
└─────────────────────────────────────┘
```

---

## 🔒 Yetki Kontrolü

### Silme Yetkisi

```typescript
// Sadece diyetisyenler görebilir
{session?.user?.role === 'dietitian' && (
  <button onClick={handleDelete}>🗑️ Sil</button>
)}
```

### API Kontrolü

```typescript
// API'de de kontrol var
if (session.user.role !== 'dietitian') {
  return 403 Forbidden
}

// Sadece oluşturan diyetisyen silebilir
if (menu.dietitianId !== session.user.id) {
  return 403 Forbidden
}
```

---

## 🎨 Öğün Yapısı

### Öğün Kartı Özellikleri:

```typescript
interface Meal {
  name: string;         // "Izgara Tavuk"
  calories: number;     // 250
  portion: string;      // "150g"
  allergens: string[];  // ["gluten", "süt"]
  rating?: number;      // 1-5 arası (opsiyonel)
}
```

### Örnek Öğün:

```json
{
  "name": "Izgara Tavuk Göğsü",
  "calories": 250,
  "portion": "150g",
  "allergens": [],
  "rating": 5
}
```

---

## 📅 Haftalık Menü Yapısı

### Günler:

- 📅 Pazartesi (monday)
- 📅 Salı (tuesday)
- 📅 Çarşamba (wednesday)
- 📅 Perşembe (thursday)
- 📅 Cuma (friday)
- 📅 Cumartesi (saturday)
- 📅 Pazar (sunday)

### Öğünler:

- 🍽️ Öğle Yemeği (lunch) - Çoklu öğün
- 🌙 Akşam Yemeği (dinner) - Çoklu öğün

### Örnek Gün Yapısı:

```json
{
  "monday": {
    "lunch": [
      { "name": "Çorba", "calories": 100, ... },
      { "name": "Ana Yemek", "calories": 300, ... },
      { "name": "Salata", "calories": 50, ... }
    ],
    "dinner": [
      { "name": "Balık", "calories": 250, ... },
      { "name": "Pilav", "calories": 200, ... }
    ]
  }
}
```

---

## 🧪 Test Senaryoları

### Senaryo 1: Menü Oluşturma

1. Diyetisyen hesabıyla giriş yapın
2. "Yeni Menü Oluştur" butonuna tıklayın
3. Hafta başlangıç tarihini seçin (örn: 18.11.2024 - Pazartesi)
4. Pazartesi için öğle yemeği ekleyin:
   ```
   Çorba - 100 kcal - 1 kase
   Izgara Tavuk - 250 kcal - 150g
   Bulgur Pilavı - 200 kcal - 1 porsiyon
   ```
5. "Menüyü Kaydet" butonuna tıklayın
6. Menüler sayfasında yeni menünüz görünmeli

### Senaryo 2: Menü Silme

1. Menüler sayfasına gidin (`/menu`)
2. Oluşturduğunuz menünün "🗑️ Sil" butonuna tıklayın
3. Onay dialogunda "Tamam" deyin
4. Menü silinmeli ve sayfa yenilenmeli
5. Menü artık listede görünmemeli

### Senaryo 3: Normal Kullanıcı Görünümü

1. Normal kullanıcı hesabıyla giriş yapın
   ```
   Email: kullanici@example.com
   Şifre: 123456
   ```
2. Menüler sayfasına gidin
3. Menüleri görebilirsiniz ama:
   - ❌ "Yeni Menü Oluştur" butonu yok
   - ❌ "Sil" butonu yok
   - ✅ Sadece menüleri okuyabilirsiniz

---

## 🐛 Sorun Giderme

### "Bu işlem için diyetisyen yetkisi gerekiyor" Hatası

**Neden:** Diyetisyen hesabı ile giriş yapmadınız

**Çözüm:**
1. Çıkış yapın
2. Diyetisyen hesabıyla giriş yapın
3. Tekrar deneyin

### Sil Butonu Görünmüyor

**Neden:** 
- Normal kullanıcı hesabıyla girdiniz
- veya Menü başka bir diyetisyen tarafından oluşturuldu

**Çözüm:**
- Diyetisyen hesabıyla giriş yapın
- Sadece kendi oluşturduğunuz menüleri silebilirsiniz

### Menü Silinmiyor

**Olası Nedenler:**
1. İnternet bağlantısı yok
2. Menü JSON dosyası yazma izni yok
3. Menü başka bir diyetisyen tarafından oluşturulmuş

**Çözüm:**
1. İnternet bağlantınızı kontrol edin
2. Konsol loglarını kontrol edin
3. Dosya izinlerini kontrol edin

---

## 📊 İstatistikler

### Menü Sayısı

Menüler sayfasında görebilirsiniz:
- Toplam menü sayısı
- Haftalara göre sıralama (en yeni önce)

### Öğün Sayıları

Her gün için:
- 🍽️ Öğle Yemekleri (X)
- 🌙 Akşam Yemekleri (Y)

---

## 🔄 Gelecek Özellikler

Planlanmış özellikler:

- [ ] Menü düzenleme
- [ ] Menü kopyalama
- [ ] Haftalık kalori toplam
- [ ] Günlük besin değerleri özet
- [ ] Menü favorileme
- [ ] PDF'e aktarma
- [ ] Menü şablonları
- [ ] Kahvaltı öğünü
- [ ] Ara öğün desteği
- [ ] Menü yorumlama

---

## 💾 Veri Saklama

### Şu An:

Menüler JSON dosyasında saklanıyor:
```
data/menus.json
```

### Gelecek:

MongoDB'ye geçiş planlanıyor:
```javascript
// MongoDB Collection: menus
{
  _id: ObjectId,
  dietitianId: ObjectId,
  weekStartDate: Date,
  meals: Object,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 📝 API Endpoint'leri

### GET /api/menu
Tüm menüleri listele

**Query Params:**
- `weekStartDate` (opsiyonel) - Belirli haftayı filtrele

**Response:**
```json
{
  "menus": [...]
}
```

### POST /api/menu
Yeni menü oluştur (Sadece diyetisyen)

**Request Body:**
```json
{
  "weekStartDate": "2024-11-18",
  "meals": { ... }
}
```

### GET /api/menu/:id
Belirli menüyü getir

### PUT /api/menu/:id
Menüyü güncelle (Sadece oluşturan diyetisyen)

### DELETE /api/menu/:id
Menüyü sil (Sadece oluşturan diyetisyen)

**Response:**
```json
{
  "message": "Menü başarıyla silindi"
}
```

---

## 🎯 Kullanım İpuçları

### Diyetisyenler İçin:

1. **Haftalık Plan Yapın**
   - Haftanın başında menüyü oluşturun
   - Günlere dengeli öğünler dağıtın

2. **Kalori Dengesine Dikkat Edin**
   - Öğle: 400-600 kcal
   - Akşam: 400-600 kcal
   - Günlük toplam: 1500-2000 kcal

3. **Alerjen Belirtmeyi Unutmayın**
   - Önemli alerjenleri işaretleyin
   - Kullanıcılar uyarıları görecek

4. **Puanlama Yapın**
   - Tavsiye edilen yemeklere 5 yıldız
   - Orta seviye yemeklere 3-4 yıldız

---

## ✅ Özellik Özeti

| Özellik | Kullanıcı | Diyetisyen |
|---------|-----------|------------|
| Menüleri Görüntüleme | ✅ | ✅ |
| Menü Oluşturma | ❌ | ✅ |
| Menü Silme | ❌ | ✅ |
| Menü Düzenleme | ❌ | 🔜 |
| Kalori Görme | ✅ | ✅ |
| Alerjen Görme | ✅ | ✅ |

---

**Son Güncelleme:** 15 Kasım 2024  
**Sürüm:** v1.1 - Silme özelliği eklendi

