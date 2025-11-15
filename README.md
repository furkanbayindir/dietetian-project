# 🥗 Besin Bilgini - Yapay Zeka Destekli Diyet Asistanı

Modern, kullanıcı dostu ve yapay zeka destekli beslenme danışmanlığı platformu.

## 🌟 Özellikler

### 👤 Kullanıcı Özellikleri
- ✅ Kullanıcı kaydı ve giriş sistemi
- ✅ Haftalık menüleri görüntüleme
- ✅ Sağlıklı tarif koleksiyonu
- ✅ Beslenme makaleleri
- ✅ AI chatbot ile beslenme danışmanlığı (OpenAI)

### 👨‍⚕️ Diyetisyen Paneli
- ✅ Kullanıcı yönetimi (CRUD)
- ✅ Haftalık menü oluşturma ve düzenleme
- ✅ Yemek ekleme, düzenleme, silme
- ✅ Tarif yönetimi
- ✅ Makale yönetimi

## 🛠️ Teknolojiler

- **Framework:** Next.js 16 (App Router)
- **Dil:** TypeScript
- **Stil:** Tailwind CSS 4
- **Veritabanı:** MongoDB (Mongoose)
- **Kimlik Doğrulama:** NextAuth.js v4
- **AI:** OpenAI API
- **Deployment:** Vercel

## 📦 Kurulum

### 1. Repository'yi Klonlayın

```bash
git clone https://github.com/KULLANICI_ADI/dietetian-project.git
cd dietetian-project
```

### 2. Bağımlılıkları Yükleyin

```bash
npm install
```

### 3. Environment Variables

`env.example.txt` dosyasını `.env.local` olarak kopyalayın ve değerleri doldurun:

```env
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_generated_secret
OPENAI_API_KEY=your_openai_api_key
```

### 4. Veritabanı Migration

```bash
node scripts/migrate-menus-to-db.mjs
```

### 5. Development Server

```bash
npm run dev
```

Uygulama http://localhost:3000 adresinde çalışacak.

## 🚀 Production Build

```bash
npm run build
npm start
```

## 📝 Test Kullanıcıları

- **Diyetisyen:** diyetisyen@example.com / 123456
- **Kullanıcı:** kullanici@example.com / 123456

## 🌐 Deployment

Detaylı deployment rehberi için [VERCEL-DEPLOYMENT.md](./VERCEL-DEPLOYMENT.md) dosyasına bakın.

## 📂 Proje Yapısı

```
dietetian-project/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── api/          # API Routes
│   │   ├── dietitian/    # Diyetisyen Paneli
│   │   └── ...
│   ├── components/       # React Bileşenleri
│   ├── lib/              # Utility fonksiyonlar
│   ├── models/           # Mongoose modelleri
│   └── types/            # TypeScript tipleri
├── scripts/              # Yardımcı scriptler
├── data/                 # Veri dosyaları (backup)
└── public/               # Statik dosyalar
```

## 🔐 Güvenlik

- Tüm şifreler bcrypt ile hashlenmiş
- NextAuth ile güvenli session yönetimi
- MongoDB bağlantısı SSL/TLS ile şifrelenmiş
- Environment variables ile hassas bilgi koruması

## 📄 Lisans

Bu proje özel/eğitim amaçlıdır.

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📧 İletişim

Sorularınız için: your-email@example.com

---

**Geliştirici:** Furkan Bayındır
**Tarih:** Kasım 2025
