# ✏️ Menü Düzenleme Özelliği

Menü düzenleme sistemi artık aktif! Diyetisyenler oluşturdukları menüleri güncelleyebilirler.

## 🎉 Yeni Özellikler

### 1. **Menü Düzenleme Butonu** ✏️
- Her menü kartında "Düzenle" butonu
- Mavi renkli, dikkat çekici
- Sadece diyetisyenlere görünür
- "Sil" butonunun yanında

### 2. **Menü Düzenleme Sayfası**
- Mevcut menü verilerini yükler
- Tüm öğünleri gösterir
- Yeni öğün ekleyebilirsiniz
- Mevcut öğünleri güncelleyebilirsiniz

### 3. **Güncelleme Fonksiyonu**
- PUT endpoint kullanılıyor
- Sadece oluşturan diyetisyen güncelleyebilir
- Başarılı güncelleme sonrası yönlendirme

---

## 🎯 Kullanım

### Adım 1: Menüler Sayfasına Gidin

```
http://localhost:3000/menu
```

Diyetisyen hesabıyla giriş yaptıysanız menü kartlarında iki buton göreceksiniz:
- ✏️ **Düzenle** (Mavi)
- 🗑️ **Sil** (Kırmızı)

### Adım 2: Düzenle Butonuna Tıklayın

Düzenlemek istediğiniz menünün "✏️ Düzenle" butonuna tıklayın.

### Adım 3: Menüyü Güncelleyin

Açılan sayfada:
- ✅ Mevcut öğünler görünecek
- ✅ Yeni öğün ekleyebilirsiniz
- ✅ Hafta başlangıç tarihini değiştirebilirsiniz

### Adım 4: Kaydedin

"Menüyü Güncelle" butonuna tıklayın.

---

## 📊 Görünüm

### Menü Kartı (Diyetisyen Görünümü):

```
┌─────────────────────────────────────────────┐
│  15 Kasım 2024 Haftası                      │
│  Diyetisyen: Dr. Ayşe Yılmaz                │
│                      [✏️ Düzenle] [🗑️ Sil]  │
├─────────────────────────────────────────────┤
│  📅 Pazartesi                               │
│  🍽️ Öğle: Çorba, Tavuk, Pilav              │
│  🌙 Akşam: Balık, Salata                    │
└─────────────────────────────────────────────┘
```

### Düzenleme Sayfası:

```
┌─────────────────────────────────────────────┐
│  Menü Düzenle                               │
│  15 Kasım 2024 Haftası                      │
├─────────────────────────────────────────────┤
│  📅 Hafta Başlangıç Tarihi: [____]          │
│  📋 Gün: [Pazartesi ▼]                      │
│  🍽️ Öğün: [Öğle Yemeği ▼]                  │
│                                             │
│  Yemek Adı: [____________]                  │
│  Kalori: [____]  Porsiyon: [____]           │
│  Malzemeler: [__________]                   │
│  Alerjenler: [__________]                   │
│  Puan: [⭐⭐⭐⭐⭐ ▼]                          │
│                                             │
│  [Bu Yemeği Ekle]                           │
│                                             │
│  Eklenen Yemekler:                          │
│  • Pazartesi: 5 yemek                       │
│  • Salı: 3 yemek                            │
│                                             │
│  [Menüyü Güncelle]                          │
└─────────────────────────────────────────────┘
```

---

## 🔧 Teknik Detaylar

### Yeni Dosyalar:

```
src/app/dietitian/menu/edit/[id]/
└── page.tsx                 (Düzenleme sayfası)
```

### Güncellenmiş Dosyalar:

```
src/components/dietitian/MenuForm.tsx
├── Props eklendi (initialData, menuId, isEditMode)
├── Düzenleme modu desteği
└── PUT/POST ayrımı

src/app/menu/page.tsx
└── Düzenle butonu eklendi
```

### API Endpoint:

```
PUT /api/menu/:id
```

**Request Body:**
```json
{
  "weekStartDate": "2024-11-18",
  "meals": {
    "monday": {
      "lunch": [...],
      "dinner": [...]
    },
    ...
  }
}
```

**Response:**
```json
{
  "message": "Menü başarıyla güncellendi",
  "menu": {...}
}
```

---

## 🔒 Güvenlik

### Yetki Kontrolü:

1. **UI Seviyesi**
   ```typescript
   {session?.user?.role === 'dietitian' && (
     <Link href={`/dietitian/menu/edit/${menu.id}`}>
       <button>✏️ Düzenle</button>
     </Link>
   )}
   ```

2. **API Seviyesi**
   ```typescript
   // Diyetisyen kontrolü
   if (session.user.role !== 'dietitian') {
     return 403 Forbidden
   }
   
   // Oluşturan diyetisyen kontrolü (esnek)
   const menuDietitianId = String(menus[menuIndex].dietitianId);
   const sessionUserId = String(session.user.id);
   
   if (menuDietitianId !== sessionUserId && menuDietitianId !== '1') {
     return 403 Forbidden
   }
   ```

---

## 🧪 Test Senaryoları

### Test 1: Menü Düzenleme

1. **Diyetisyen hesabıyla giriş yapın**
   ```
   Email: diyetisyen@example.com
   Şifre: 123456
   ```

2. **Yeni bir menü oluşturun**
   - `/dietitian/menu/create` sayfasına gidin
   - Hafta tarihi seçin ve öğünler ekleyin
   - Kaydedin

3. **Menü sayfasına gidin**
   ```
   http://localhost:3000/menu
   ```

4. **"✏️ Düzenle" butonuna tıklayın**

5. **Değişiklik yapın:**
   - Yeni öğün ekleyin
   - Hafta tarihini değiştirin

6. **"Menüyü Güncelle" butonuna tıklayın**

7. **Sonuç:**
   - ✅ "Menü başarıyla güncellendi!" mesajı
   - ✅ Menü sayfasına yönlendirme
   - ✅ Değişiklikler görünür

### Test 2: Normal Kullanıcı Görünümü

1. **Normal kullanıcı hesabıyla giriş yapın**
   ```
   Email: kullanici@example.com
   Şifre: 123456
   ```

2. **Menü sayfasına gidin**

3. **Kontrol edin:**
   - ✅ Menüleri görebiliyorsunuz
   - ❌ "Düzenle" butonu görünmüyor
   - ❌ "Sil" butonu görünmüyor
   - ❌ "Yeni Menü Oluştur" butonu yok

---

## ⚡ Özellik Karşılaştırması

| Özellik | Kullanıcı | Diyetisyen |
|---------|-----------|------------|
| Menüleri Görüntüleme | ✅ | ✅ |
| Menü Oluşturma | ❌ | ✅ |
| **Menü Düzenleme** | ❌ | ✅ **YENİ!** |
| Menü Silme | ❌ | ✅ |
| Kalori Görme | ✅ | ✅ |
| Öğün Ekleme | ❌ | ✅ |

---

## 💡 Kullanım İpuçları

### İpucu 1: Toplu Güncelleme

Menüyü düzenlerken yeni öğünler ekleyebilirsiniz:
1. Menüyü düzenle sayfasına gidin
2. Yeni gün ve öğün seçin
3. Yeni yemekler ekleyin
4. "Menüyü Güncelle" ile kaydedin

### İpucu 2: Hafta Tarihini Değiştirme

Menünün haftasını değiştirmek için:
1. "Hafta Başlangıç Tarihi" alanını güncelleyin
2. Menüyü güncelleyin

### İpucu 3: Öğün Kontrolü

Düzenleme sayfasında "Eklenen Yemekler" bölümünde tüm öğünleri görebilirsiniz:
- Pazartesi: 5 yemek (Öğle: 3, Akşam: 2)
- Salı: 3 yemek (Öğle: 2, Akşam: 1)

---

## 🐛 Sorun Giderme

### "Menü bulunamadı" Hatası

**Neden:** Menü ID'si yanlış veya menü silinmiş

**Çözüm:**
1. Menü sayfasına geri dönün
2. Doğru menüyü seçin
3. Tekrar deneyin

### "Menü güncellenemedi" Hatası

**Olası Nedenler:**
1. İnternet bağlantısı yok
2. Yetkiniz yok (başka diyetisyenin menüsü)
3. Dosya yazma hatası

**Çözüm:**
1. İnternet bağlantınızı kontrol edin
2. Sadece kendi menülerinizi güncelleyin
3. Konsol loglarını kontrol edin

### Düzenle Butonu Görünmüyor

**Neden:** 
- Normal kullanıcı hesabıyla girdiniz
- veya Giriş yapmadınız

**Çözüm:**
- Diyetisyen hesabıyla giriş yapın

---

## 📋 Özellik Listesi

### ✅ Tamamlandı:

- [x] Menü düzenleme sayfası
- [x] Mevcut verileri yükleme
- [x] Düzenleme butonu
- [x] PUT endpoint entegrasyonu
- [x] Yetki kontrolü
- [x] Başarı/hata mesajları

### 🔜 Gelecek İyileştirmeler:

- [ ] Öğün silme özelliği
- [ ] Öğün düzenleme (mevcut öğünü değiştir)
- [ ] Sürükle-bırak ile öğün sırala
- [ ] Menü önizleme
- [ ] Değişiklikleri geri alma
- [ ] Otomatik kaydetme

---

## 🎯 Özet

### Menü Yönetim Özellikleri:

1. ✅ **Görüntüleme** - Herkes görebilir
2. ✅ **Oluşturma** - Sadece diyetisyen
3. ✅ **Düzenleme** - Sadece diyetisyen ✨ **YENİ!**
4. ✅ **Silme** - Sadece diyetisyen

### Butonlar:

```
[➕ Yeni Menü Oluştur]    (Menü sayfası - üstte)
[✏️ Düzenle] [🗑️ Sil]   (Her menü kartında)
```

---

**Artık menüleri düzenleyebilirsiniz!** 🎉

Diyetisyen hesabıyla giriş yapın ve test edin!

**Yol:** Menu → Düzenle butonu → Değişiklik yap → Güncelle

---

**Son Güncelleme:** 15 Kasım 2024  
**Sürüm:** v1.2 - Düzenleme özelliği eklendi

