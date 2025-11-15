# 🚀 Başlangıç Kılavuzu

Bu kılavuz, projeyi ilk kez çalıştıracaklar için adım adım talimatlar içerir.

## ✅ Ön Gereksinimler

Projeyi çalıştırmadan önce aşağıdaki yazılımların kurulu olduğundan emin olun:

1. **Node.js** (v18 veya üzeri)
   - İndirme: https://nodejs.org/
   - Kontrol: `node --version`

2. **MongoDB**
   - **Seçenek 1 - Yerel Kurulum**: https://www.mongodb.com/try/download/community
   - **Seçenek 2 - MongoDB Atlas** (Cloud): https://www.mongodb.com/cloud/atlas/register
   - Kontrol: `mongod --version`

3. **OpenAI API Anahtarı**
   - https://platform.openai.com/api-keys adresinden alabilirsiniz
   - Ücretli bir hesap gerektirir (GPT-4 kullanımı için)

## 📋 Kurulum Adımları

### 1. Bağımlılıkları Yükleyin

\`\`\`bash
npm install
\`\`\`

### 2. Ortam Değişkenlerini Ayarlayın

Proje kök dizininde \`.env.local\` dosyası zaten oluşturulmuş. Bu dosyayı düzenleyin:

\`\`\`bash
# .env.local dosyasını düzenleyin
\`\`\`

**Yapılması gerekenler:**

1. **MongoDB URI**: 
   - Yerel MongoDB kullanıyorsanız: `mongodb://localhost:27017/dietetian-db` (değiştirmeyin)
   - MongoDB Atlas kullanıyorsanız: Connection string'inizi yapıştırın

2. **NEXTAUTH_SECRET**: 
   - Güçlü bir secret key oluşturun
   - Oluşturmak için: `openssl rand -base64 32` komutunu çalıştırın
   - Veya: https://generate-secret.vercel.app/ adresini kullanın

3. **OPENAI_API_KEY**:
   - OpenAI dashboard'unuzdan API anahtarınızı alın
   - Buraya yapıştırın

**Örnek .env.local:**
\`\`\`env
MONGODB_URI=mongodb://localhost:27017/dietetian-db
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=super-secret-key-change-me-in-production-abc123xyz
OPENAI_API_KEY=sk-proj-abcdefghijklmnopqrstuvwxyz123456789
\`\`\`

### 3. MongoDB'yi Başlatın

#### Yerel MongoDB kullanıyorsanız:

**macOS/Linux:**
\`\`\`bash
mongod
\`\`\`

**Windows:**
- MongoDB Compass uygulamasını açın veya
- Services'den MongoDB'yi başlatın

#### MongoDB Atlas kullanıyorsanız:
- Herhangi bir şey yapmanıza gerek yok, cloud'da çalışıyor

### 4. Geliştirme Sunucusunu Başlatın

\`\`\`bash
npm run dev
\`\`\`

### 5. Tarayıcıda Açın

http://localhost:3000 adresine gidin

## 🎯 İlk Kullanım

### 1. Hesap Oluşturun

1. Ana sayfada "Kayıt Ol" butonuna tıklayın
2. Bilgilerinizi girin
3. **Hesap Türü** olarak:
   - Normal kullanım için: **Kullanıcı**
   - Menü ve tarif eklemek için: **Diyetisyen**
4. Kayıt Ol'a tıklayın

### 2. Giriş Yapın

1. "Giriş Yap" sayfasına gidin
2. Email ve şifrenizi girin
3. Giriş yapın

### 3. Yapay Zeka Asistanı ile Sohbet Edin

Ana sayfada sohbet kutusunda şunları deneyebilirsiniz:

**Örnek Sorular:**
- "Bugün ne yesem?"
- "1500 kalorilik bir akşam yemeği önerisi verir misin?"
- "Veganlar için protein kaynakları nelerdir?"
- "Kilo vermek için nasıl bir diyet yapmalıyım?"
- "Kahvaltıda yumurta yerine ne yiyebilirim?"

### 4. Diyetisyen Özellikleri (Diyetisyen hesabıyla)

1. Üst menüden "Diyetisyen Paneli"ne gidin
2. **Menü Oluşturma:**
   - "Yeni Menü Oluştur" butonuna tıklayın
   - Hafta başlangıç tarihini seçin
   - Her gün için öğünleri ekleyin
   - Kalori, besin değerleri, alerjen bilgilerini girin
   - Menüyü kaydedin

3. **Tarif Ekleme:**
   - "Yeni Tarif Ekle" butonuna tıklayın
   - Tarif detaylarını doldurun

4. **Makale Yazma:**
   - "Yeni Makale Yaz" butonuna tıklayın
   - İçeriği yazın ve yayınlayın

## 🔧 Sorun Giderme

### MongoDB Bağlantı Hatası

**Hata:** "MongoNetworkError: connect ECONNREFUSED"

**Çözüm:**
- MongoDB'nin çalıştığından emin olun: `mongod`
- `.env.local` dosyasında MONGODB_URI'nın doğru olduğunu kontrol edin

### OpenAI API Hatası

**Hata:** "OpenAI API error" veya "Invalid API key"

**Çözüm:**
- API anahtarınızın doğru olduğunu kontrol edin
- OpenAI hesabınızda bakiye olduğundan emin olun
- API anahtarının aktif olduğunu doğrulayın

### Port 3000 Kullanımda

**Hata:** "Port 3000 is already in use"

**Çözüm:**
\`\`\`bash
# Farklı bir port kullanın
npm run dev -- -p 3001
\`\`\`

### NextAuth Hatası

**Hata:** "NEXTAUTH_SECRET or NEXTAUTH_URL is not configured"

**Çözüm:**
- `.env.local` dosyasının proje kök dizininde olduğundan emin olun
- Dosya adının tam olarak `.env.local` olduğunu kontrol edin
- Sunucuyu yeniden başlatın

## 📚 Kullanışlı Komutlar

\`\`\`bash
# Geliştirme sunucusu
npm run dev

# Production build
npm run build

# Production sunucusu
npm start

# Linter kontrolü
npm run lint

# TypeScript tip kontrolü
npx tsc --noEmit
\`\`\`

## 🎨 Proje Sayfaları

- **/** - Ana sayfa (Chat interface ile)
- **/login** - Giriş sayfası
- **/register** - Kayıt sayfası
- **/menu** - Haftalık menüler
- **/recipes** - Tarifler
- **/articles** - Makaleler
- **/dietitian** - Diyetisyen paneli (sadece diyetisyenler)
- **/dietitian/menu/create** - Menü oluştur (sadece diyetisyenler)

## 💡 İpuçları

1. **İlk Test İçin**: Diyetisyen hesabı oluşturun ve önce birkaç menü ekleyin
2. **Yapay Zeka Testi**: Giriş yaptıktan sonra chat'i test edin, daha iyi yanıtlar alırsınız
3. **Profil Güncelleme**: Kullanıcı profilinizde yaş, kilo, hedef gibi bilgileri eklerseniz AI daha kişisel öneriler verir
4. **Alerjen Bilgisi**: Menülere alerjen eklerken virgülle ayırın: "gluten, süt, yumurta"

## 🆘 Yardım

Sorun yaşarsanız:
1. `node_modules` klasörünü silin ve `npm install` komutunu tekrar çalıştırın
2. `.next` klasörünü silin ve sunucuyu yeniden başlatın
3. MongoDB'nin çalıştığından emin olun
4. Tarayıcı konsolunda hata mesajlarını kontrol edin

## 🎉 Başarılar!

Artık projeniz çalışıyor! Sağlıklı kodlamalar! 🥗

