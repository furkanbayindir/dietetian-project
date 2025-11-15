# 🔧 Giriş Sorunu Çözümü

## ❌ Sorun: "GET http://localhost:3000/api/auth/error 500"

Bu hata NextAuth yapılandırmasında veya environment variables'da bir sorun olduğunu gösterir.

## ✅ Yapılan Düzeltmeler

### 1. `.env.local` Dosyası Düzeltildi
- ❌ **Önceki:** `OPENAI_API_KEY=OPENAI_API_KEY=sk-proj-...` (çift yazılmış)
- ✅ **Şimdi:** `OPENAI_API_KEY=sk-proj-...` (doğru)
- ✅ **NEXTAUTH_SECRET** güçlendirildi

### 2. Auth Konfigürasyonu İyileştirildi
- ✅ Debug mode eklendi (development'ta)
- ✅ Error page yapılandırması eklendi
- ✅ Login form'a detaylı hata mesajları eklendi
- ✅ Console log'ları eklendi (debug için)

---

## 🚀 Şimdi Yapmanız Gerekenler

### Adım 1: Sunucuyu Yeniden Başlatın (ZORUNLU!)

**ÖNEMLİ:** `.env.local` değiştiği için sunucuyu mutlaka yeniden başlatmalısınız!

```bash
# Terminal'de:
Ctrl+C  (sunucuyu durdur)

npm run dev  (yeniden başlat)
```

### Adım 2: Tarayıcı Cache'ini Temizleyin

```bash
# Tarayıcıda:
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)

# Veya
F12 > Application > Clear storage > Clear site data
```

### Adım 3: Console'u Açık Tutun

Tarayıcıda F12 tuşuna basın ve **Console** sekmesini açık tutun. Giriş yaparken log'ları göreceksiniz.

### Adım 4: Giriş Yapın

```
http://localhost:3000/login

Kullanıcı Adı: kullanici
Şifre: test123
```

---

## 📊 Console'da Görecekleriniz

### ✅ Başarılı Giriş:
```
Giriş denemesi: kullanici
Giriş sonucu: {ok: true, error: null, status: 200, url: "http://localhost:3000/"}
Giriş başarılı! Yönlendiriliyor...
```

### ❌ Hatalı Giriş (Yanlış Şifre):
```
Giriş denemesi: kullanici
Giriş sonucu: {ok: false, error: "CredentialsSignin", status: 401, url: null}
Giriş hatası: CredentialsSignin
```

---

## 🔍 Sorun Devam Ediyorsa

### Kontrol 1: .env.local Doğru mu?

Terminal'de çalıştırın:
```bash
cat .env.local
```

Görmeli siniz:
```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=besin-bilgini-2024-super-secret-key-abc123xyz789
OPENAI_API_KEY=sk-proj-...
```

**Kontrol edin:**
- ✅ `NEXTAUTH_SECRET` var mı?
- ✅ `OPENAI_API_KEY` tek satırda mı?
- ✅ Satır sonlarında fazladan karakter yok mu?

### Kontrol 2: Port Doğru mu?

Sunucu 3000 portunda mı çalışıyor?

Terminal'de görmeli siniz:
```
▲ Next.js 16.0.1
- Local:        http://localhost:3000
```

Eğer farklı bir port görüyorsanız (örn: 3001), `.env.local`'de `NEXTAUTH_URL`'yi güncelleyin.

### Kontrol 3: Node Modules

Eğer hala sorun varsa:
```bash
rm -rf node_modules
rm package-lock.json
npm install
npm run dev
```

---

## 🎯 Test Senaryoları

### Test 1: Yanlış Şifre
```
Kullanıcı Adı: kullanici
Şifre: yanlis123
```
**Beklenen:** "Giriş başarısız: CredentialsSignin" hatası

### Test 2: Yanlış Kullanıcı Adı
```
Kullanıcı Adı: yanliskullanici
Şifre: test123
```
**Beklenen:** "Giriş başarısız: CredentialsSignin" hatası

### Test 3: Doğru Bilgiler
```
Kullanıcı Adı: kullanici
Şifre: test123
```
**Beklenen:** Ana sayfaya yönlendirilme ✅

### Test 4: Diyetisyen Girişi
```
Kullanıcı Adı: diyetisyen
Şifre: test123
```
**Beklenen:** Ana sayfaya yönlendirilme + Navbar'da "Diyetisyen Paneli" görünür ✅

---

## 🐛 Debug Bilgileri

### Terminal'de Görecekleriniz

NextAuth debug mode açık olduğu için terminal'de detaylı log'lar göreceksiniz:

```
[next-auth][debug] ... 
```

Bu log'lar sorun tespitinde yardımcı olur.

### Tarayıcı Network Sekmesinde

F12 > Network sekmesinde:

1. **POST /api/auth/callback/credentials** isteğini bulun
2. Status: 200 olmalı (başarılı giriş)
3. Response'da redirect URL olmalı

Eğer 500 görüyorsanız:
- Response sekmesinde hata detaylarını okuyun
- Console sekmesinde hata mesajlarını kontrol edin

---

## ✅ Başarı Göstergeleri

Giriş başarılı olduğunda:

1. **Navbar değişir:**
   - ❌ "Giriş Yap" butonu kaybolur
   - ✅ "Merhaba, Kullanıcı" görünür
   - ✅ "Çıkış Yap" butonu görünür

2. **Ana sayfa chat:**
   - ❌ "Giriş yapın" mesajı kaybolur
   - ✅ "Merhaba! Ben Besin Bilgini 👋" görünür
   - ✅ Mesaj yazma kutusu görünür

3. **Debug sayfası:**
   ```
   http://localhost:3000/debug
   
   Status: authenticated ✅
   Session var mı?: ✅ Evet
   Kullanıcı ID: 2
   İsim: Kullanıcı
   ```

---

## 💡 Ekstra İpuçları

### Çerezleri Temizleyin

Eğer eski oturum bilgileri varsa sorun çıkarabilir:

1. F12 > Application
2. Cookies > http://localhost:3000
3. Tüm çerezleri sil
4. Sayfayı yenile

### Farklı Tarayıcı

Gizli mod (Incognito) veya farklı bir tarayıcı deneyin.

### Port Değişikliği

Eğer port 3000 meşgulse:
```bash
npm run dev -- -p 3001
```

Sonra `.env.local`'de:
```
NEXTAUTH_URL=http://localhost:3001
```

---

## 📞 Destek

Hala sorun yaşıyorsanız, lütfen şunları paylaşın:

1. **Terminal çıktısı** (sunucu başlatırken)
2. **Console log'ları** (giriş yaparken)
3. **Network hatası** (F12 > Network > /api/auth/callback/credentials)
4. `.env.local` dosyası içeriği (API key'i gizleyerek)

**Başarılar! 🚀**



