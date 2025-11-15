# 🔐 Test Kullanıcı Bilgileri

Bu dokümanda sistemdeki test kullanıcılarının giriş bilgileri bulunmaktadır.

## 👥 Mevcut Kullanıcılar

### 1. Kullanıcı Hesabı
```
Email: kullanici@example.com
Şifre: 123456
Rol: user
```

**Özellikler:**
- ✅ Menüleri görüntüleme
- ✅ Chatbot ile konuşma
- ✅ Tarifleri inceleme
- ✅ Makaleleri okuma
- ❌ İçerik oluşturma

**Giriş:**
```
http://localhost:3000/login
```

---

### 2. Diyetisyen Hesabı
```
Email: diyetisyen@example.com
Şifre: 123456
Rol: dietitian
```

**Özellikler:**
- ✅ Tüm kullanıcı özellikleri
- ✅ Kullanıcı yönetimi
- ✅ Menü oluşturma
- ✅ Tarif ekleme
- ✅ Makale yazma
- ✅ Diyetisyen paneline erişim

**Giriş:**
```
http://localhost:3000/login
```

**Diyetisyen Paneli:**
```
http://localhost:3000/dietitian
```

**Kullanıcı Yönetimi:**
```
http://localhost:3000/dietitian/users
```

---

## 🆕 Yeni Kullanıcı Oluşturma

### Kayıt Sayfasından (Normal Kullanıcı)
```
http://localhost:3000/register
```
- Sadece "user" rolü oluşturulur
- Email benzersiz olmalı
- Şifre minimum 6 karakter

### Diyetisyen Panelinden (Tüm Roller)
```
http://localhost:3000/dietitian/users
```
- Diyetisyen hesabıyla giriş gerekli
- "user" veya "dietitian" rolü seçilebilir
- Email benzersiz olmalı
- Şifre minimum 6 karakter

---

## 🔄 Kullanıcıyı Diyetisyen Yapma

### Yöntem 1: Diyetisyen Panelinden
1. Diyetisyen hesabıyla giriş yap
2. `/dietitian/users` sayfasına git
3. Kullanıcının "Düzenle" butonuna tıkla
4. Rol'ü "Diyetisyen" olarak değiştir
5. "Güncelle" butonuna tıkla

### Yöntem 2: MongoDB'den
```javascript
db.users.updateOne(
  { email: "kullanici@example.com" },
  { $set: { role: "dietitian" } }
)
```

---

## 📊 Veritabanında Görüntüleme

### Debug Sayfası
```
http://localhost:3000/debug/database
```

### MongoDB Atlas
1. https://cloud.mongodb.com
2. Database → Browse Collections
3. dietitian-app → users

### API Endpoint
```
http://localhost:3000/api/debug/collections
```

---

## 🔒 Güvenlik Notları

- ⚠️ Bu bilgiler sadece development ortamı içindir
- ⚠️ Production'da güçlü şifreler kullanın
- ⚠️ Test kullanıcı bilgilerini kimseyle paylaşmayın
- ⚠️ Şifreler veritabanında bcrypt ile hashlenmiş olarak saklanır

---

## 📝 Hızlı Erişim

### Ana Sayfa
```
http://localhost:3000/
```

### Giriş
```
http://localhost:3000/login
```

### Kayıt
```
http://localhost:3000/register
```

### Diyetisyen Paneli
```
http://localhost:3000/dietitian
```

### Kullanıcı Yönetimi
```
http://localhost:3000/dietitian/users
```

### Debug Sayfası
```
http://localhost:3000/debug/database
```

---

## 🆘 Şifremi Unuttum

### Yöntem 1: Diyetisyen Panelinden Değiştirme
1. Diyetisyen hesabıyla giriş yap
2. Kullanıcı yönetiminden şifreyi değiştir

### Yöntem 2: MongoDB'den Değiştirme
```javascript
const bcrypt = require('bcryptjs');
const newPassword = await bcrypt.hash('yeniSifre123', 10);

db.users.updateOne(
  { email: "kullanici@example.com" },
  { $set: { password: newPassword } }
)
```

---

## 📌 Önemli

Bu döküman sadece sizin için hazırlanmıştır. Test kullanıcı bilgileri giriş ekranında ve anasayfada görünmez.

**Son Güncelleme:** 15 Kasım 2024

