# 🚀 Vercel'de Deployment Rehberi

Bu rehber, Besin Bilgini uygulamasını Vercel'de yayınlamak için gereken adımları içerir.

## 📋 Ön Gereksinimler

- [x] MongoDB Atlas hesabı (veritabanı için)
- [x] OpenAI API anahtarı (chatbot için)
- [x] Git repository (GitHub, GitLab veya Bitbucket)
- [x] Vercel hesabı

## 🔐 1. NEXTAUTH_SECRET Oluşturma

Terminal'de şu komutu çalıştırın:

```bash
openssl rand -base64 32
```

Bu komut size benzersiz bir secret key üretecek. Bunu saklayın!

## 🗄️ 2. MongoDB Atlas Ayarları

### Mevcut MongoDB Bağlantısı
Eğer zaten MongoDB Atlas kullanıyorsanız:

1. MongoDB Atlas'a giriş yapın
2. **Database Access** → Kullanıcı şifrenizin doğru olduğundan emin olun
3. **Network Access** → `0.0.0.0/0` IP adresini ekleyin (Vercel için)
4. **Database** → **Connect** → **Connect your application**
5. Connection string'i kopyalayın

```
mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>?retryWrites=true&w=majority
```

## 📦 3. Git Repository Hazırlama

### Proje klasöründe:

```bash
# Git başlat (henüz başlatmadıysanız)
git init

# Tüm dosyaları ekle
git add .

# İlk commit
git commit -m "Initial commit - Besin Bilgini App"

# GitHub'da yeni repository oluşturun, sonra:
git remote add origin https://github.com/KULLANICI_ADI/REPO_ADI.git
git branch -M main
git push -u origin main
```

## 🚀 4. Vercel'de Deploy

### Adım 1: Vercel'e Giriş
1. https://vercel.com adresine gidin
2. GitHub hesabınızla giriş yapın

### Adım 2: Yeni Proje Oluştur
1. **Add New** → **Project** tıklayın
2. GitHub repository'nizi seçin
3. **Import** tıklayın

### Adım 3: Proje Ayarları
- **Framework Preset:** Next.js (otomatik algılanacak)
- **Root Directory:** `./` (varsayılan)
- **Build Command:** `npm run build` (varsayılan)
- **Output Directory:** `.next` (varsayılan)

### Adım 4: Environment Variables
**Environment Variables** bölümüne şunları ekleyin:

```env
MONGODB_URI=mongodb+srv://kullanici:sifre@cluster.mongodb.net/dbname?retryWrites=true&w=majority

NEXTAUTH_URL=https://your-app-name.vercel.app

NEXTAUTH_SECRET=your_generated_secret_here

OPENAI_API_KEY=sk-your-openai-api-key-here
```

**ÖNEMLİ:** 
- `NEXTAUTH_URL` değerini Vercel'in size vereceği URL ile güncelleyin
- Her bir değeri ayrı satıra ekleyin
- Production, Preview ve Development için aynı değerleri kullanın

### Adım 5: Deploy Et
**Deploy** butonuna tıklayın ve bekleyin! ⏳

## 🎉 5. İlk Deployment Sonrası

### URL'inizi Alın
Deploy tamamlandıktan sonra Vercel size bir URL verecek:
```
https://your-app-name.vercel.app
```

### NEXTAUTH_URL Güncelleme
1. Vercel Dashboard → Project → **Settings** → **Environment Variables**
2. `NEXTAUTH_URL` değerini gerçek URL'iniz ile güncelleyin
3. **Redeploy** yapın (üst menüden Deployments → en son deployment → ⋯ → Redeploy)

## 🔧 6. Veritabanı Migrasyonu

İlk deployment'tan sonra, MongoDB'nizi doldurmak için:

```bash
# Local'de migration çalıştırın
node scripts/migrate-menus-to-db.mjs
```

Veya:
1. Vercel Dashboard → Project → **Functions** tab
2. API route'lar üzerinden manuel olarak menü oluşturun

## ✅ 7. Test Etme

1. Uygulamanızı açın: `https://your-app-name.vercel.app`
2. Kayıt olun veya giriş yapın
3. Tüm özellikleri test edin:
   - ✅ Kullanıcı kaydı
   - ✅ Giriş yapma
   - ✅ Menü görüntüleme
   - ✅ Chatbot
   - ✅ Diyetisyen paneli (diyetisyen hesabıyla)

## 🐛 Sorun Giderme

### Build Hatası
- Vercel Dashboard → Deployments → İlgili deployment → **Logs**
- Hata mesajlarını okuyun

### MongoDB Bağlantı Hatası
- `MONGODB_URI` formatını kontrol edin
- MongoDB Atlas'ta Network Access'i kontrol edin
- Kullanıcı şifresinde özel karakterler varsa URL encode edin

### NextAuth Hatası
- `NEXTAUTH_URL` doğru mu?
- `NEXTAUTH_SECRET` tanımlı mı?
- Browser console'da hata var mı?

### Runtime Hatası
- Vercel Dashboard → Project → **Runtime Logs**
- Real-time logları inceleyin

## 🔄 8. Güncelleme Yapma

Her kod değişikliğinde:

```bash
git add .
git commit -m "Değişiklik açıklaması"
git push
```

Vercel otomatik olarak yeni deployment yapacak! 🎉

## 📊 9. Domain Bağlama (Opsiyonel)

Kendi domain'inizi bağlamak için:

1. Vercel Dashboard → Project → **Settings** → **Domains**
2. Domain'inizi ekleyin
3. DNS kayıtlarını güncelleyin
4. `NEXTAUTH_URL` environment variable'ını yeni domain ile güncelleyin

## 🔐 10. Güvenlik Kontrol Listesi

- [x] `.env.local` dosyası Git'te yok (.gitignore'da)
- [x] MongoDB şifresinde özel karakterler URL encode edilmiş
- [x] `NEXTAUTH_SECRET` güçlü ve benzersiz
- [x] MongoDB Network Access doğru yapılandırılmış
- [x] Environment variables Production'da tanımlı

## 📱 11. İzleme ve Analytics

Vercel otomatik olarak şunları sağlar:
- **Analytics:** Sayfa görüntüleme ve performans
- **Speed Insights:** Core Web Vitals
- **Runtime Logs:** Gerçek zamanlı uygulama logları
- **Deployment History:** Tüm deployment geçmişi

Dashboard'dan bunları takip edebilirsiniz!

---

## 🆘 Yardım

Sorun yaşarsanız:
- Vercel Documentation: https://vercel.com/docs
- Next.js Documentation: https://nextjs.org/docs
- MongoDB Atlas Documentation: https://docs.atlas.mongodb.com/

---

**Tebrikler! Uygulamanız artık canlı! 🎉**

Deployment URL'iniz: `https://your-app-name.vercel.app`

