# 📋 Menü Nasıl Eklenir? - Adım Adım Rehber

## 🎯 Diyetisyen İçin Menü Ekleme Rehberi

### ✅ Önkoşul:
**Diyetisyen olarak giriş yapmış olmalısınız!**

```
http://localhost:3000/login

Kullanıcı Adı: diyetisyen
Şifre: test123
```

---

## 🚀 Yöntem 1: Menü Sayfasından

### Adım 1: Menüler Sayfasına Gidin
```
Navbar > Menüler
```

### Adım 2: "Yeni Menü Oluştur" Butonuna Tıklayın

Diyetisyen olarak giriş yaptıysanız:
- ✅ Sağ üstte **"➕ Yeni Menü Oluştur"** butonu görürsünüz
- ✅ Veya ortada büyük **"🍽️ İlk Menüyü Oluştur"** butonu

**NOT:** Bu butonları sadece **diyetisyen** kullanıcıları görür!

---

## 🚀 Yöntem 2: Diyetisyen Panelinden

### Adım 1: Diyetisyen Paneline Gidin
```
Navbar > Diyetisyen Paneli
```

### Adım 2: "Yeni Menü Oluştur" Kartına Tıklayın

**Menü Yönetimi** kartında:
- **"Yeni Menü Oluştur"** butonuna tıklayın

---

## 🚀 Yöntem 3: Direkt URL

```
http://localhost:3000/dietitian/menu/create
```

---

## 📝 Menü Oluşturma Formu

### Adım 1: Hafta Başlangıç Tarihini Seçin

```
Hafta Başlangıç Tarihi: [Tarih seçici]
```

**Örnek:** 2024-11-04 (Pazartesi)

### Adım 2: Gün Seçin

```
Gün Seçin: [Pazartesi ▼]
```

Seçenekler:
- Pazartesi
- Salı
- Çarşamba
- Perşembe
- Cuma
- Cumartesi
- Pazar

### Adım 3: Öğün Tipi Seçin

```
Öğün Tipi: [Kahvaltı ▼]
```

Seçenekler:
- Kahvaltı
- Öğle Yemeği
- Akşam Yemeği

### Adım 4: Yemek Bilgilerini Doldurun

#### A) Yemek Adı *
```
Yemek Adı: Yumurtalı Kahvaltı Tabağı
```

#### B) Açıklama (Opsiyonel)
```
Açıklama: Protein açısından zengin, doyurucu ve lezzetli bir kahvaltı seçeneği.
```

#### C) Besin Değerleri *

```
Kalori:     350  kcal
Protein:    18   g
Karbonhidrat: 35 g
Yağ:        12   g
```

#### D) Malzemeler
```
Malzemeler: 2 yumurta, 2 dilim tam buğday ekmeği, 1 domates, 1 salatalık, 50g beyaz peynir
```

**NOT:** Virgülle ayırın!

#### E) Alerjenler
```
Alerjenler: yumurta, gluten, süt
```

**NOT:** Virgülle ayırın!

#### F) Puanlama

```
Puanlama: [⭐⭐⭐⭐⭐]
```

Seçenekler:
- Puan Yok
- ⭐ (1 yıldız)
- ⭐⭐ (2 yıldız)
- ⭐⭐⭐ (3 yıldız)
- ⭐⭐⭐⭐ (4 yıldız)
- ⭐⭐⭐⭐⭐ (5 yıldız)

### Adım 5: "Bu Öğünü Ekle" Butonuna Tıklayın

```
[Bu Öğünü Ekle]
```

✅ Öğün eklendi! Altta **"Eklenen Öğünler"** bölümünde göreceksiniz:
```
Pazartesi: 1 öğün
```

### Adım 6: Diğer Öğünleri Ekleyin

**Aynı gün için diğer öğünler:**
- Öğün Tipi: **Öğle Yemeği** seçin
- Yemek bilgilerini doldurun
- "Bu Öğünü Ekle"

**Diğer günler için:**
- Gün: **Salı** seçin
- Öğün Tipi: **Kahvaltı** seçin
- Yemek bilgilerini doldurun
- "Bu Öğünü Ekle"

### Adım 7: Menüyü Kaydedin

Tüm öğünleri ekledikten sonra:

```
[Menüyü Kaydet]
```

✅ **Başarılı!** Menü kaydedildi ve `/menu` sayfasına yönlendirileceksiniz.

---

## 🎯 Örnek: Pazartesi Kahvaltısı

```
Hafta Başlangıç Tarihi: 2024-11-04
Gün: Pazartesi
Öğün Tipi: Kahvaltı

Yemek Adı: Yumurtalı Kahvaltı Tabağı
Açıklama: Protein açısından zengin kahvaltı
Kalori: 350
Protein: 18
Karbonhidrat: 35
Yağ: 12
Malzemeler: 2 yumurta, tam buğday ekmeği, domates, salatalık, beyaz peynir
Alerjenler: yumurta, gluten, süt
Puanlama: ⭐⭐⭐⭐⭐
```

➕ **"Bu Öğünü Ekle"** tıkla

---

## 📊 Minimum Gereksinimler

Bir menü kaydetmek için:

- ✅ En az **1 öğün** eklenmiş olmalı
- ✅ **Hafta başlangıç tarihi** seçilmiş olmalı
- ✅ Her öğün için **zorunlu alanlar** doldurulmuş olmalı:
  - Yemek Adı
  - Kalori
  - Protein
  - Karbonhidrat
  - Yağ

---

## 🎨 Görünüm Farkları

### Normal Kullanıcı (user) Görünümü:
```
Haftalık Menüler
─────────────────

┌──────────────────────────────┐
│ Henüz menü bulunmamaktadır.  │
│ Diyetisyenlerimiz yakında    │
│ menüleri ekleyecektir.       │
└──────────────────────────────┘
```

### Diyetisyen (dietitian) Görünümü:
```
Haftalık Menüler        [➕ Yeni Menü Oluştur]
─────────────────

┌──────────────────────────────┐
│           📋                 │
│                              │
│      Henüz Menü Yok         │
│                              │
│  İlk haftalık menüyü siz    │
│  oluşturun!                  │
│                              │
│  [🍽️ İlk Menüyü Oluştur]    │
└──────────────────────────────┘
```

---

## 🔍 Sorun Giderme

### "Yeni Menü Oluştur" Butonu Görünmüyor

**Sebep:** Diyetisyen olarak giriş yapmamışsınız.

**Çözüm:**
1. Çıkış yapın (Navbar > Çıkış Yap)
2. Tekrar giriş yapın:
   ```
   Kullanıcı: diyetisyen
   Şifre: test123
   ```
3. Menüler sayfasına gidin
4. Artık buton görünecek! ✅

### "Diyetisyen Paneli" Menüsü Yok

**Sebep:** User olarak giriş yapmışsınız.

**Çözüm:** Diyetisyen hesabı ile giriş yapın.

### "Bu işlem için diyetisyen yetkisi gerekiyor" Hatası

**Sebep:** API diyetisyen kontrolü yapıyor ve siz user'sınız.

**Çözüm:** Diyetisyen hesabı ile giriş yapın.

---

## ✅ Kontrol Listesi

Menü eklemeden önce:

- [ ] Diyetisyen olarak giriş yaptım
- [ ] Navbar'da "Merhaba, Diyetisyen" yazıyor
- [ ] "Diyetisyen Paneli" menüsü görünüyor
- [ ] Menüler sayfasında "Yeni Menü Oluştur" butonu var

Menü eklerken:

- [ ] Hafta başlangıç tarihi seçtim
- [ ] En az 1 öğün ekledim
- [ ] Zorunlu alanları doldurdum
- [ ] "Menüyü Kaydet" butonuna tıkladım

Menü eklendikten sonra:

- [ ] `/menu` sayfasına yönlendirildim
- [ ] Oluşturduğum menüyü görüyorum
- [ ] `data/menus.json` dosyası oluştu

---

## 🎓 İpuçları

1. **Hafta Planlaması:** Önce 1 günü tamamen doldurun, sonra diğer günlere geçin
2. **Kopyala-Yapıştır:** Benzer yemekler için bilgileri kopyalayabilirsiniz
3. **Kalori Hesaplama:** Online kalori hesaplayıcılar kullanabilirsiniz
4. **Alerjenler:** Yaygın alerjenleri mutlaka belirtin (gluten, süt, yumurta, fıstık)
5. **Puanlama:** Kişisel favori yemeklerinize 5 yıldız verin

---

## 📱 Kısa Yol

En hızlı menü ekleme yolu:

```
1. Diyetisyen giriş yap
2. Git: /dietitian/menu/create
3. Tarih seç, öğün ekle, kaydet!
```

---

**Artık menü ekleyebilirsiniz! Bol şans! 🍽️✨**



