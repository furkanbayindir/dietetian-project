# 📝 Kayıt Sistemi Rehberi

Kullanıcıların nasıl hesap oluşturabileceğine dair detaylı rehber.

## ✅ Tamamlanan İşlemler

### 1. Kayıt Formu Oluşturuldu
- ✅ Ad/Soyad alanı
- ✅ Email alanı
- ✅ Şifre alanı
- ✅ Şifre tekrar alanı
- ✅ Hesap türü seçimi (Kullanıcı / Diyetisyen)
- ✅ Form validasyonu
- ✅ Otomatik giriş yapma

### 2. API Endpoint Hazır
- ✅ `/api/auth/register` endpoint'i aktif
- ✅ Email benzersizlik kontrolü
- ✅ Şifre hashleme (bcrypt)
- ✅ MongoDB'ye kaydetme

### 3. UI Güncellemeleri
- ✅ Anasayfaya "Kayıt Ol" butonu eklendi
- ✅ Navbar'a "Kayıt Ol" ve "Giriş Yap" butonları eklendi
- ✅ Kayıt sayfası güzel tasarlandı

---

## 🚀 Kayıt Sistemi Nasıl Çalışır?

### Kayıt Akışı:

1. **Kullanıcı Formu Doldurur**
   - Ad/Soyad
   - Email
   - Şifre (en az 6 karakter)
   - Hesap türü seçimi

2. **Form Validasyonu**
   - Tüm alanlar doldurulmuş mu?
   - Şifre en az 6 karakter mi?
   - Şifreler eşleşiyor mu?

3. **API'ye Gönderilir**
   - Email benzersiz mi kontrol edilir
   - Şifre bcrypt ile hashlenir
   - MongoDB'ye kaydedilir

4. **Otomatik Giriş**
   - Kayıt başarılıysa otomatik giriş yapılır
   - Anasayfaya yönlendirilir

---

## 📍 Erişim Noktaları

### 1. Anasayfa
```
http://localhost:3000/
```
"Kayıt Ol" butonuna tıklayın

### 2. Doğrudan Kayıt Sayfası
```
http://localhost:3000/register
```

### 3. Navbar
Her sayfanın üstündeki "Kayıt Ol" butonuna tıklayın

---

## 👤 Hesap Türleri

### Kullanıcı Hesabı
**Özellikler:**
- ✅ Menüleri görüntüleme
- ✅ Chatbot ile konuşma
- ✅ Tarifleri inceleme
- ✅ Makaleleri okuma
- ❌ İçerik oluşturma

### Diyetisyen Hesabı
**Özellikler:**
- ✅ Tüm kullanıcı özellikleri
- ✅ Menü oluşturma
- ✅ Tarif ekleme
- ✅ Makale yazma
- ✅ Diyetisyen paneline erişim

---

## 🧪 Test Etme

### Yeni Hesap Oluşturma Testi

1. Anasayfada "Kayıt Ol" butonuna tıklayın
2. Formu doldurun:
   ```
   Ad Soyad: Test Kullanıcı
   Email: test@example.com
   Şifre: test123
   Şifre Tekrar: test123
   Hesap Türü: Kullanıcı
   ```
3. "Kayıt Ol" butonuna tıklayın
4. Başarılı mesajını görmelisiniz
5. Otomatik olarak giriş yapılıp anasayfaya yönlendirilmelisiniz

### Email Benzersizlik Testi

1. Aynı email ile tekrar kayıt olmayı deneyin
2. "Bu email adresi zaten kullanılıyor" hatası görmelisiniz

### Validasyon Testi

**Boş Alan:**
- Form boş bırakıldığında "Lütfen tüm alanları doldurun" hatası

**Kısa Şifre:**
- 5 karakterlik şifre girildiğinde "Şifre en az 6 karakter olmalıdır" hatası

**Şifre Uyuşmazlığı:**
- Farklı şifreler girildiğinde "Şifreler eşleşmiyor" hatası

---

## 🗄️ Veritabanında Nasıl Saklanır?

### Users Collection

```javascript
{
  "_id": ObjectId("..."),
  "name": "Test Kullanıcı",
  "email": "test@example.com",
  "password": "$2a$10$...", // Hashlenmiş şifre
  "role": "user",
  "createdAt": ISODate("2024-11-15T..."),
  "updatedAt": ISODate("2024-11-15T...")
}
```

**Güvenlik:**
- ✅ Şifreler düz metin olarak saklanmaz
- ✅ bcrypt ile hashlenmiş
- ✅ Salt kullanılır (bcrypt default: 10 rounds)

---

## 🔒 Güvenlik Özellikleri

### 1. Şifre Güvenliği
- Minimum 6 karakter
- bcrypt ile hashleme
- Salt kullanımı

### 2. Email Benzersizliği
- Aynı email ile birden fazla hesap açılamaz
- Kayıt öncesi kontrol yapılır

### 3. Input Validasyonu
- Client-side validasyon
- Server-side validasyon
- SQL injection koruması (MongoDB kullanıyoruz)

### 4. HTTPS (Production'da)
- Production'da HTTPS zorunlu
- Development'ta HTTP yeterli

---

## 📊 Kayıt İstatistikleri

Kayıtlı kullanıcıları görüntülemek için:

### Debug Sayfası
```
http://localhost:3000/debug/database
```

### API Endpoint
```
http://localhost:3000/api/debug/collections
```

### MongoDB Atlas
1. [MongoDB Atlas](https://cloud.mongodb.com)
2. Database → Browse Collections
3. `dietitian-app` → `users`

---

## 🐛 Sorun Giderme

### Kayıt butonu çalışmıyor

**Çözüm:**
1. Konsolu kontrol edin (F12)
2. Network sekmesinde istekleri kontrol edin
3. Sunucunun çalıştığından emin olun

### "Bu email adresi zaten kullanılıyor" hatası

**Çözüm:**
1. Farklı bir email deneyin
2. Veya MongoDB'den mevcut kullanıcıyı silin:
   ```bash
   # MongoDB'ye bağlan
   mongosh "your-connection-string"
   
   # Kullanıcıyı sil
   use dietitian-app
   db.users.deleteOne({ email: "test@example.com" })
   ```

### Otomatik giriş çalışmıyor

**Çözüm:**
1. Konsol loglarını kontrol edin
2. NextAuth yapılandırmasını kontrol edin
3. Session cookies'lerini kontrol edin

### Şifre hatası

**Çözüm:**
1. En az 6 karakter kullanın
2. Şifrelerin eşleştiğinden emin olun
3. Özel karakterler kullanabilirsiniz

---

## 📈 İleri Seviye Özellikler (Gelecek)

### Potansiyel Eklemeler:

- [ ] Email doğrulama sistemi
- [ ] Şifre gücü göstergesi
- [ ] "Şifremi Unuttum" özelliği
- [ ] Sosyal medya ile kayıt (Google, Facebook)
- [ ] İki faktörlü doğrulama (2FA)
- [ ] Profil resmi yükleme
- [ ] Kullanıcı profilini düzenleme

---

## 📝 API Dökümanı

### POST /api/auth/register

**Request Body:**
```json
{
  "name": "Test Kullanıcı",
  "email": "test@example.com",
  "password": "test123",
  "role": "user" // veya "dietitian"
}
```

**Success Response (201):**
```json
{
  "message": "Kullanıcı başarıyla oluşturuldu",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Test Kullanıcı",
    "email": "test@example.com",
    "role": "user"
  }
}
```

**Error Responses:**

**400 - Eksik Alan:**
```json
{
  "error": "Tüm alanlar zorunludur"
}
```

**400 - Email Zaten Var:**
```json
{
  "error": "Bu email adresi zaten kullanılıyor"
}
```

**500 - Sunucu Hatası:**
```json
{
  "error": "Kullanıcı oluşturulurken bir hata oluştu"
}
```

---

## 🎯 Kullanım Örnekleri

### Örnek 1: Normal Kullanıcı
```
Ad Soyad: Ahmet Yılmaz
Email: ahmet@example.com
Şifre: ahmet123
Hesap Türü: Kullanıcı
```

### Örnek 2: Diyetisyen
```
Ad Soyad: Dr. Ayşe Demir
Email: ayse.demir@example.com
Şifre: ayse123
Hesap Türü: Diyetisyen
```

---

## ✅ Kontrol Listesi

Kayıt sisteminiz çalışıyor mu? Kontrol edin:

- [ ] Anasayfada "Kayıt Ol" butonu görünüyor mu?
- [ ] Navbar'da "Kayıt Ol" butonu görünüyor mu?
- [ ] `/register` sayfası açılıyor mu?
- [ ] Form tüm alanları içeriyor mu?
- [ ] Validasyon çalışıyor mu?
- [ ] Kayıt başarılı oluyor mu?
- [ ] MongoDB'ye kaydediliyor mu?
- [ ] Otomatik giriş çalışıyor mu?
- [ ] Email benzersizlik kontrolü çalışıyor mu?

---

**Not:** Bu rehber development ortamı için hazırlanmıştır. Production ortamına geçmeden önce ek güvenlik önlemleri (HTTPS, rate limiting, CAPTCHA, vb.) eklenmeli.

