# 🔍 Chat Görünmüyor - Sorun Giderme

## ❓ Durum: "Metin yazabileceğim bir ekran görmüyorum"

### ✅ Kontrol Listesi

#### 1. Giriş Yaptınız mı?

**ÖNEMLI:** Chat'i kullanmak için **mutlaka giriş yapmalısınız!**

**Giriş yapmadan önce göreceğiniz:**
- Sadece bir kutu ve içinde: "Yapay zeka asistanımızla sohbet etmek için lütfen giriş yapın."
- ❌ Mesaj yazma kutusu YOK
- ❌ "Gönder" butonu YOK

**Giriş yaptıktan sonra göreceğiniz:**
- "Merhaba! Ben Besin Bilgini 👋" mesajı
- ✅ Altta mesaj yazma kutusu ("Bir soru sorun..." placeholder)
- ✅ Yanında yeşil "Gönder" butonu

### 🚀 Çözüm Adımları

#### Adım 1: Giriş Yapın
1. Sağ üstte "Giriş Yap" butonuna tıklayın
2. Veya direkt: http://localhost:3000/login
3. Bilgileri girin:
   - **Kullanıcı Adı:** `kullanici` veya `diyetisyen`
   - **Şifre:** `test123`
4. "Giriş Yap" butonuna tıklayın

#### Adım 2: Ana Sayfaya Gidin
1. Giriş yaptıktan sonra otomatik olarak ana sayfaya yönlendirilirsiniz
2. Veya üst menüden "Ana Sayfa" linkine tıklayın

#### Adım 3: Aşağı Scroll Yapın
1. Ana sayfada **aşağı kaydırın**
2. "Besin Bilgini ile Sohbet Edin" başlığını arayın
3. Altında chat kutusunu göreceksiniz

#### Adım 4: Chat'i Kullanın
1. Mesaj kutusuna tıklayın
2. Bir mesaj yazın (örn: "Merhaba")
3. "Gönder" butonuna tıklayın veya Enter tuşuna basın

---

## 🖼️ Nasıl Görünmeli?

### Giriş Yapmadan ÖNCE:
```
┌─────────────────────────────────────┐
│  Besin Bilgini ile Sohbet Edin     │
├─────────────────────────────────────┤
│                                     │
│  Yapay zeka asistanımızla sohbet   │
│  etmek için lütfen giriş yapın.    │
│                                     │
└─────────────────────────────────────┘
```

### Giriş Yaptıktan SONRA:
```
┌─────────────────────────────────────┐
│  Besin Bilgini ile Sohbet Edin     │
├─────────────────────────────────────┤
│                                     │
│     Merhaba! Ben Besin Bilgini 👋   │
│     Size beslenme ve diyet          │
│     konularında yardımcı            │
│     olabilirim. Ne öğrenmek         │
│     istersiniz?                     │
│                                     │
├─────────────────────────────────────┤
│ [Bir soru sorun...]      [Gönder]  │
└─────────────────────────────────────┘
```

---

## 🔍 Detaylı Kontroller

### Kontrol 1: Giriş Durumu
Sağ üstte ne görüyorsunuz?

**❌ Giriş yapmadıysanız:**
- "Giriş Yap" butonu görünür

**✅ Giriş yaptıysanız:**
- "Merhaba, Kullanıcı" veya "Merhaba, Diyetisyen" yazısı görünür
- "Çıkış Yap" butonu görünür

### Kontrol 2: Hangi Sayfadasınız?
Tarayıcı adres çubuğunda ne yazıyor?

**✅ Ana sayfa:**
- `http://localhost:3000/` veya `http://localhost:3000`

**❌ Başka bir sayfa:**
- `/login`, `/menu`, `/recipes` vb.
- **Çözüm:** Üst menüden "Ana Sayfa" linkine tıklayın

### Kontrol 3: Chat Görünüyor mu?
Ana sayfada aşağı kaydırdığınızda:

**Göreceğiniz başlıklar sırasıyla:**
1. "Yapay Zeka Destekli Diyet Asistanınız" (en üstte)
2. 👉 **"Besin Bilgini ile Sohbet Edin"** ← Chat burası!
3. "Haftalık Menüler" / "Sağlıklı Tarifler" / "Bilgilendirici Makaleler"
4. "Nasıl Çalışır?"
5. "Hemen Başlayın!"

Chat 2. başlığın altında olmalı!

---

## 🐛 Hala Görünmüyorsa

### Çözüm 1: Sayfayı Yenileyin
```
F5 veya Ctrl+R / Cmd+R
```

### Çözüm 2: Hard Refresh
```
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)
```

### Çözüm 3: Cache Temizleyin
1. Tarayıcı geliştirici araçlarını açın (F12)
2. Network sekmesine gidin
3. "Disable cache" işaretleyin
4. Sayfayı yenileyin

### Çözüm 4: Farklı Tarayıcı Deneyin
- Chrome
- Firefox
- Safari
- Edge

### Çözüm 5: Sunucuyu Yeniden Başlatın
```bash
# Terminal'de Ctrl+C ile durdurun
# Sonra tekrar başlatın:
npm run dev
```

### Çözüm 6: Console Hatalarını Kontrol Edin
1. F12 tuşuna basın
2. "Console" sekmesine gidin
3. Kırmızı hata mesajları var mı?
4. Varsa buraya yazın, yardımcı olalım

---

## 📸 Ekran Görüntüsü Rehberi

### 1. Ana Sayfa - Üst Kısım
```
┌────────────────────────────────────────────────┐
│ 🥗 Besin Bilgini   Ana Sayfa  Menüler ...     │
│                           Merhaba, Kullanıcı ⚙ │
└────────────────────────────────────────────────┘

      Yapay Zeka Destekli Diyet Asistanınız
      ──────────────────────────────────────
```

### 2. Chat Bölümü (Scroll yapınca)
```
      Besin Bilgini ile Sohbet Edin
      ─────────────────────────────

┌─────────────────────────────────────────────┐
│                                             │
│  Merhaba! Ben Besin Bilgini 👋              │
│  Size beslenme ve diyet konularında         │
│  yardımcı olabilirim.                       │
│                                             │
├─────────────────────────────────────────────┤
│ Bir soru sorun...               [Gönder] ✓  │
└─────────────────────────────────────────────┘
```

---

## ✅ Başarı Kriterleri

Chat çalışıyorsa:

- [x] Giriş yaptınız
- [x] Ana sayfadasınız (URL: `http://localhost:3000/`)
- [x] "Besin Bilgini ile Sohbet Edin" başlığı görünüyor
- [x] "Merhaba! Ben Besin Bilgini 👋" mesajı görünüyor
- [x] Altta bir input kutusu var (placeholder: "Bir soru sorun...")
- [x] Yanında yeşil "Gönder" butonu var
- [x] Input'a tıklayınca yazabiliyorsunuz

Tüm kriterler ✅ ise **chat tamamen çalışıyor!**

---

## 🆘 Hala Sorun Varsa

Lütfen şu bilgileri paylaşın:

1. **Giriş durumunuz:** Giriş yaptınız mı? Sağ üstte ne görüyorsunuz?
2. **Hangi sayfadasınız:** URL adres çubuğunda ne yazıyor?
3. **Ne görüyorsunuz:** Chat bölümünde tam olarak ne görünüyor?
4. **Console hataları:** F12 > Console'da hata var mı?
5. **Ekran görüntüsü:** Mümkünse ana sayfanın ekran görüntüsü

Bu bilgilerle size daha iyi yardımcı olabiliriz! 🚀