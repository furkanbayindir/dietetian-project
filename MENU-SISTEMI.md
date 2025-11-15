# 📋 Haftalık Menü Sistemi - JSON Tabanlı

## 🎯 Özellikler

Diyetisyen kullanıcıları artık haftalık menüleri girebilir ve düzenleyebilir!

### ✅ Yapılabilenler:

1. **Menü Oluşturma** (Sadece diyetisyen)
   - Haftalık menü girişi
   - 7 gün için öğün planlaması
   - Her gün için: Kahvaltı, Öğle, Akşam
   - Opsiyonel: Atıştırmalıklar

2. **Menü Görüntüleme** (Herkes)
   - Tüm kullanıcılar menüleri görebilir
   - Tarih bazlı filtreleme
   - Besin değerleri gösterimi

3. **Menü Düzenleme** (Sadece oluşturan diyetisyen)
   - Kendi oluşturduğu menüleri güncelleyebilir

4. **Menü Silme** (Sadece oluşturan diyetisyen)
   - Kendi oluşturduğu menüleri silebilir

---

## 💾 Veri Saklama: JSON Dosyası

### Neden JSON?

MongoDB henüz bağlanmadığı için menüler **local JSON dosyasında** saklanıyor:

```
/data/menus.json
```

### JSON Yapısı:

```json
[
  {
    "id": "1699123456789",
    "dietitianId": "1",
    "dietitianName": "Diyetisyen",
    "weekStartDate": "2024-11-04",
    "meals": {
      "monday": {
        "breakfast": {
          "name": "Yumurtalı Kahvaltı",
          "description": "Protein açısından zengin",
          "calories": 350,
          "protein": 18,
          "carbs": 35,
          "fat": 12,
          "ingredients": ["2 yumurta", "tam buğday ekmeği", "domates"],
          "allergens": ["yumurta", "gluten"],
          "rating": 5
        },
        "lunch": { ... },
        "dinner": { ... }
      },
      "tuesday": { ... },
      ...
    },
    "createdAt": "2024-11-04T10:00:00.000Z",
    "updatedAt": "2024-11-04T10:00:00.000Z"
  }
]
```

---

## 🔧 API Endpoints

### 1. Menü Listesi (GET)
```
GET /api/menu
GET /api/menu?weekStartDate=2024-11-04
```

**Response:**
```json
{
  "menus": [...]
}
```

### 2. Menü Oluştur (POST) - Sadece Diyetisyen
```
POST /api/menu
```

**Body:**
```json
{
  "weekStartDate": "2024-11-04",
  "meals": {
    "monday": {
      "breakfast": {...},
      "lunch": {...},
      "dinner": {...}
    },
    ...
  }
}
```

### 3. Tekil Menü (GET)
```
GET /api/menu/[id]
```

### 4. Menü Güncelle (PUT) - Sadece Sahibi
```
PUT /api/menu/[id]
```

### 5. Menü Sil (DELETE) - Sadece Sahibi
```
DELETE /api/menu/[id]
```

---

## 🎨 Kullanıcı Arayüzü

### Diyetisyen Paneli

**URL:** `/dietitian/menu/create`

**Özellikler:**
- 📅 Hafta başlangıç tarihi seçimi
- 📋 Gün seçimi (Pazartesi-Pazar)
- 🍽️ Öğün tipi seçimi (Kahvaltı/Öğle/Akşam)
- ✏️ Yemek detayları:
  - İsim
  - Açıklama
  - Kalori (kcal)
  - Protein (g)
  - Karbonhidrat (g)
  - Yağ (g)
  - Malzemeler (virgülle ayırarak)
  - Alerjenler (virgülle ayırarak)
  - Puanlama (1-5 yıldız)

### Menü Görüntüleme

**URL:** `/menu`

**Özellikler:**
- 📊 Tüm menülerin listesi
- 📅 Tarih bazlı sıralama (en yeni önce)
- 🍽️ Günlük öğün kartları
- 📈 Besin değerleri gösterimi
- ⭐ Yemek puanları
- ⚠️ Alerjen uyarıları

---

## 🚀 Nasıl Kullanılır?

### 1. Diyetisyen Olarak Giriş Yapın

```
http://localhost:3000/login

Kullanıcı Adı: diyetisyen
Şifre: test123
```

### 2. Diyetisyen Paneline Gidin

```
http://localhost:3000/dietitian
```

"Yeni Menü Oluştur" butonuna tıklayın.

### 3. Menü Gir işi Yapın

```
http://localhost:3000/dietitian/menu/create
```

**Adımlar:**
1. Hafta başlangıç tarihini seçin
2. Gün seçin (örn: Pazartesi)
3. Öğün tipi seçin (örn: Kahvaltı)
4. Yemek bilgilerini doldurun:
   - İsim: "Yumurtalı Kahvaltı"
   - Kalori: 350
   - Protein: 18
   - Karbonhidrat: 35
   - Yağ: 12
   - Malzemeler: yumurta, ekmek, domates
   - Alerjenler: yumurta, gluten
   - Puan: 5 yıldız
5. "Bu Öğünü Ekle" butonuna tıklayın
6. Diğer günler ve öğünler için tekrarlayın
7. Tüm öğünleri ekledikten sonra "Menüyü Kaydet"

### 4. Menüleri Görüntüleyin

```
http://localhost:3000/menu
```

Oluşturduğunuz menü burada görünecek!

---

## 📁 Dosya Yapısı

```
dietetian-project/
├── data/
│   └── menus.json           # JSON veritabanı
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── menu/
│   │   │       ├── route.ts         # Liste & Oluştur
│   │   │       └── [id]/route.ts    # Detay, Güncelle, Sil
│   │   ├── menu/
│   │   │   └── page.tsx     # Menü görüntüleme (herkes)
│   │   └── dietitian/
│   │       └── menu/
│   │           └── create/
│   │               └── page.tsx     # Menü oluşturma (diyetisyen)
│   └── components/
│       └── dietitian/
│           └── MenuForm.tsx # Menü formu bileşeni
```

---

## 🔄 MongoDB'ye Geçiş

Gelecekte MongoDB bağlandığında:

### Değişecekler:
- ✅ JSON dosyası yerine MongoDB kullanılacak
- ✅ API'ler otomatik MongoDB'ye geçecek
- ✅ İlişkisel sorgular mümkün olacak

### Değişmeyecekler:
- ✅ UI aynı kalacak
- ✅ API endpoint'leri aynı
- ✅ Menü yapısı aynı

### Geçiş Adımları:
1. MongoDB'yi başlat
2. `.env.local`'de `MONGODB_URI`'yi ayarla
3. API route'larında:
   - `readMenus()` → `Menu.find()`
   - `writeMenus()` → `Menu.create()`
4. JSON dosyası silinebilir

---

## 💡 Önemli Notlar

### JSON Dosyası:
- ✅ Otomatik oluşturulur
- ✅ `.gitignore`'a eklendi (commit'lenmez)
- ✅ Her menü kaydında güncellenir
- ⚠️ Sunucu yeniden başlatılınca veriler kaybolmaz
- ⚠️ Ancak dosya silinirse veriler gider

### Güvenlik:
- ✅ Sadece diyetisyenler menü oluşturabilir
- ✅ Sadece menü sahibi düzenleyebilir/silebilir
- ✅ Herkes okuyabilir

### Performans:
- ✅ JSON dosyası küçük olduğu için hızlı
- ✅ Bellek üzerinde çalışmıyor (kalıcı)
- ⚠️ Binlerce menü için uygun değil (MongoDB gerekir)

---

## 🐛 Sorun Giderme

### Menü Kaydedilmiyor

**Kontrol:**
1. Diyetisyen olarak giriş yaptınız mı?
2. `data` klasörü var mı?
3. Yazma izni var mı?

**Çözüm:**
```bash
# data klasörünü manuel oluştur
mkdir -p data
echo "[]" > data/menus.json
```

### Menüler Görünmüyor

**Kontrol:**
1. `data/menus.json` dosyası var mı?
2. İçinde veri var mı?

**Çözüm:**
```bash
cat data/menus.json
```

Boş `[]` ise henüz menü eklenmemiş.

### Menü Formu Açılmıyor

**Kontrol:**
1. Diyetisyen olarak giriş yaptınız mı?
2. URL doğru mu? `/dietitian/menu/create`

---

## ✅ Test Senaryosu

1. ✅ Diyetisyen olarak giriş yap
2. ✅ Diyetisyen paneline git
3. ✅ "Yeni Menü Oluştur" tıkla
4. ✅ Bugünün tarihini seç
5. ✅ Pazartesi Kahvaltı ekle
6. ✅ Menüyü kaydet
7. ✅ `/menu` sayfasına git
8. ✅ Oluşturduğun menü görünüyor!

---

**Artık diyetisyenler menü oluşturabilir! 🎉**

MongoDB bağlanana kadar JSON ile çalışıyor, sonra otomatik geçiş yapılacak! ✨



