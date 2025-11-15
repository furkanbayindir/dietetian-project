# 👥 Kullanıcı Yönetimi Rehberi

Diyetisyen panelinde kullanıcı yönetimi özelliklerinin kullanım kılavuzu.

## 🎯 Özellikler

Diyetisyenler artık tüm kullanıcıları yönetebilir:

- ✅ Tüm kullanıcıları görüntüleme
- ✅ Kullanıcı arama
- ✅ Yeni kullanıcı ekleme
- ✅ Kullanıcı bilgilerini düzenleme
- ✅ Kullanıcı silme
- ✅ Rol değiştirme (User ↔ Dietitian)
- ✅ İstatistikler

---

## 🚀 Kullanıcı Yönetimine Erişim

### 1. Diyetisyen Hesabıyla Giriş Yapın

Diyetisyen hesabı ile giriş yapmanız gerekiyor:
- Email: `diyetisyen@example.com`
- Şifre: `123456`

### 2. Diyetisyen Paneline Gidin

```
http://localhost:3000/dietitian
```

veya Navbar'dan **"Diyetisyen Paneli"** linkine tıklayın

### 3. Kullanıcı Yönetimi

Diyetisyen panelinde **"👥 Kullanıcı Yönetimi"** kartına tıklayın

veya doğrudan:
```
http://localhost:3000/dietitian/users
```

---

## 📊 Kullanıcı Yönetim Sayfası

### İstatistik Kartları

Sayfanın üstünde 3 istatistik kartı var:

1. **Toplam Kullanıcı** - Sistemdeki tüm kullanıcı sayısı
2. **Kullanıcı** - "user" rolündeki kullanıcılar
3. **Diyetisyen** - "dietitian" rolündeki kullanıcılar

### Arama Özelliği

- İsim veya email ile arama yapabilirsiniz
- Gerçek zamanlı filtreleme
- Büyük/küçük harf duyarsız

### Kullanıcı Tablosu

Tabloda şu bilgiler gösterilir:
- **Kullanıcı**: Ad soyad
- **Email**: Email adresi
- **Rol**: Kullanıcı veya Diyetisyen (renkli badge)
- **Kayıt Tarihi**: Hesap oluşturma tarihi
- **İşlemler**: Düzenle ve Sil butonları

---

## ➕ Yeni Kullanıcı Ekleme

### Adımlar:

1. **"+ Yeni Kullanıcı Ekle"** butonuna tıklayın
2. **Form'u doldurun:**
   - Ad Soyad (zorunlu)
   - Email (zorunlu, benzersiz olmalı)
   - Şifre (zorunlu, en az 6 karakter)
   - Rol (Kullanıcı veya Diyetisyen)
3. **"Ekle"** butonuna tıklayın
4. Başarılı mesajı görünecek
5. Liste otomatik yenilenecek

### Önemli Notlar:

- Email adresi benzersiz olmalı
- Aynı email ile birden fazla hesap açılamaz
- Şifre otomatik olarak hashlenmiş olarak saklanır

---

## ✏️ Kullanıcı Düzenleme

### Adımlar:

1. Kullanıcının satırında **"Düzenle"** butonuna tıklayın
2. **Düzenleme form'u açılır:**
   - Ad Soyad değiştirilebilir
   - Email değiştirilebilir
   - Şifre değiştirilebilir (boş bırakılırsa değişmez)
   - Rol değiştirilebilir
3. **"Güncelle"** butonuna tıklayın
4. Değişiklikler kaydedilecek

### İpuçları:

- **Şifre alanını boş bırakın** eğer şifreyi değiştirmek istemiyorsanız
- Email değiştirirken yeni email'in benzersiz olduğundan emin olun
- Kullanıcıyı diyetisyen yapmak için rolü değiştirin

### Rol Değiştirme:

**User → Dietitian:**
- Kullanıcıyı düzenleyin
- Rol'ü "Diyetisyen" olarak değiştirin
- Kullanıcı artık diyetisyen paneline erişebilir

**Dietitian → User:**
- Diyetisyeni düzenleyin
- Rol'ü "Kullanıcı" olarak değiştirin
- Artık diyetisyen paneline erişemez

---

## 🗑️ Kullanıcı Silme

### Adımlar:

1. Kullanıcının satırında **"Sil"** butonuna tıklayın
2. Onay dialogu çıkacak
3. **"Tamam"** diyerek onaylayın
4. Kullanıcı silinecek

### Güvenlik Özellikleri:

- ⚠️ **Kendi hesabınızı silemezsiniz**
- ⚠️ Silme işlemi geri alınamaz
- ⚠️ Onay dialogu gösterilir

---

## 🔒 Güvenlik ve Yetkiler

### Yetki Kontrolü

Kullanıcı yönetimi sadece **diyetisyen** rolündeki kullanıcılara açıktır:

```typescript
// API'de otomatik kontrol
if (session.user.role !== 'dietitian') {
  return 403 Forbidden
}
```

### Normal Kullanıcılar:

- ❌ Kullanıcı listesini göremez
- ❌ `/dietitian/users` sayfasına erişemez
- ❌ API endpoint'lerine erişemez
- ✅ Sadece kendi profilini görebilir

### Diyetisyenler:

- ✅ Tüm kullanıcıları görebilir
- ✅ Yeni kullanıcı ekleyebilir
- ✅ Kullanıcıları düzenleyebilir
- ✅ Kullanıcıları silebilir
- ✅ Rol değiştirebilir

---

## 📡 API Endpoint'leri

### GET /api/users
Tüm kullanıcıları listele (şifreler hariç)

**Yetki:** Sadece diyetisyen

**Response:**
```json
{
  "success": true,
  "users": [...],
  "count": 5
}
```

### POST /api/users
Yeni kullanıcı ekle

**Yetki:** Sadece diyetisyen

**Request Body:**
```json
{
  "name": "Test Kullanıcı",
  "email": "test@example.com",
  "password": "test123",
  "role": "user"
}
```

### GET /api/users/:id
Tek kullanıcı detayı

**Yetki:** Sadece diyetisyen

### PUT /api/users/:id
Kullanıcı güncelle

**Yetki:** Sadece diyetisyen

**Request Body:**
```json
{
  "name": "Yeni İsim",
  "email": "yeni@email.com",
  "password": "yeni123", // opsiyonel
  "role": "dietitian"
}
```

### DELETE /api/users/:id
Kullanıcı sil

**Yetki:** Sadece diyetisyen

**Özel Kural:** Kendi hesabını silemez

---

## 🧪 Test Senaryoları

### Senaryo 1: Yeni Kullanıcı Ekleme

1. Diyetisyen olarak giriş yapın
2. Kullanıcı yönetimi sayfasına gidin
3. "Yeni Kullanıcı Ekle" butonuna tıklayın
4. Form'u doldurun:
   ```
   Ad Soyad: Test Kullanıcı
   Email: test@example.com
   Şifre: test123
   Rol: Kullanıcı
   ```
5. "Ekle" butonuna tıklayın
6. Başarı mesajı görün
7. Yeni kullanıcı listede görünmeli

### Senaryo 2: Kullanıcıyı Diyetisyen Yapma

1. Listeden bir kullanıcı seçin
2. "Düzenle" butonuna tıklayın
3. Rol'ü "Diyetisyen" olarak değiştirin
4. "Güncelle" butonuna tıklayın
5. Kullanıcının badge'i değişmeli (mor renk)
6. O kullanıcı artık diyetisyen paneline erişebilir

### Senaryo 3: Kullanıcı Arama

1. Arama kutusuna bir isim veya email yazın
2. Liste otomatik filtrelenmeli
3. Eşleşen kullanıcılar görünmeli

### Senaryo 4: Kullanıcı Silme

1. Silmek istediğiniz kullanıcının "Sil" butonuna tıklayın
2. Onay dialogunu kabul edin
3. Kullanıcı listeden kaldırılmalı
4. Başarı mesajı görünmeli

---

## 🐛 Sorun Giderme

### "Bu işlem için yetkiniz yok" Hatası

**Neden:** Diyetisyen hesabı ile giriş yapmadınız

**Çözüm:**
1. Çıkış yapın
2. Diyetisyen hesabı ile giriş yapın
3. Tekrar deneyin

### "Bu email adresi zaten kullanılıyor" Hatası

**Neden:** Aynı email ile başka bir hesap var

**Çözüm:**
1. Farklı bir email kullanın
2. Veya mevcut kullanıcıyı düzenleyin

### "Kendi hesabınızı silemezsiniz" Hatası

**Neden:** Giriş yaptığınız hesabı silmeye çalışıyorsunuz

**Çözüm:**
- Başka bir hesabı silin
- Veya başka bir diyetisyen hesabı ile giriş yapın

### Kullanıcılar Görünmüyor

**Çözüm:**
1. Sayfa yüklendi mi kontrol edin
2. Console'da hata var mı bakın
3. API'nin çalıştığından emin olun (`/api/users`)
4. MongoDB bağlantısını kontrol edin

---

## 📈 İstatistikler ve Raporlar

### Kullanıcı İstatistikleri

Sayfanın üstünde görünen kartlar:

```
[Toplam Kullanıcı]   [Kullanıcılar]   [Diyetisyenler]
        5                  3                 2
```

### Gelecek Özellikler

Planlanmış özellikler:
- [ ] Kullanıcı aktivite logları
- [ ] Son giriş tarihleri
- [ ] Kullanıcı istatistikleri (grafik)
- [ ] Toplu işlemler (seçili kullanıcıları sil)
- [ ] Excel'e dışa aktarma
- [ ] Kullanıcı filtreleme (rol, tarih)
- [ ] Sayfalama (çok fazla kullanıcı varsa)

---

## 💡 İpuçları

### Veritabanından Manuel Kullanıcı Düzenleme

MongoDB'den direkt düzenlemek isterseniz:

```javascript
// MongoDB Compass veya mongosh ile
db.users.updateOne(
  { email: "kullanici@example.com" },
  { $set: { role: "dietitian" } }
)
```

### İlk Diyetisyen Hesabı Oluşturma

Eğer hiç diyetisyen yoksa:

**Yöntem 1: Seed Script**
```bash
npm run seed
```

**Yöntem 2: MongoDB'den Manuel**
```javascript
db.users.updateOne(
  { email: "kullanici@example.com" },
  { $set: { role: "dietitian" } }
)
```

### Tüm Kullanıcıları Görüntüleme

Debug sayfasından:
```
http://localhost:3000/debug/database
```

---

## 🔄 Güncellemeler

### v1.0 - İlk Sürüm
- ✅ Kullanıcı listeleme
- ✅ Kullanıcı ekleme
- ✅ Kullanıcı düzenleme
- ✅ Kullanıcı silme
- ✅ Rol yönetimi
- ✅ Arama özelliği
- ✅ İstatistikler

---

## 📞 Destek

Sorun yaşarsanız:
1. `SORUN-GIDERME.md` dosyasına bakın
2. Console loglarını kontrol edin
3. API endpoint'lerini test edin

---

**Not:** Bu özellik sadece diyetisyen hesaplarına açıktır. Normal kullanıcılar erişemez.

