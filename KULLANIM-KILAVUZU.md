# 📖 Kullanım Kılavuzu

## 🚀 Hızlı Başlangıç (Veritabanısız)

Proje şu anda **statik test kullanıcıları** ile çalışmaktadır. MongoDB veritabanı bağlantısı yapılmadan da test edebilirsiniz!

### 1. Projeyi Başlatın

```bash
npm run dev
```

Tarayıcıda açın: http://localhost:3000

### 2. Test Kullanıcıları

Projeye giriş yapmak için iki test kullanıcısı bulunmaktadır:

#### 👤 Normal Kullanıcı
- **Kullanıcı Adı:** `kullanici`
- **Şifre:** `test123`
- **Yetkiler:**
  - Yapay zeka chat kullanımı ✅
  - Menüleri görüntüleme ✅
  - Tariflere erişim ✅
  - Makaleleri okuma ✅

#### 👨‍⚕️ Diyetisyen
- **Kullanıcı Adı:** `diyetisyen`
- **Şifre:** `test123`
- **Yetkiler:**
  - Tüm kullanıcı yetkileri ✅
  - Diyetisyen paneli erişimi ✅
  - Menü oluşturma ✅
  - Tarif ekleme ✅
  - Makale yazma ✅

## 🎯 Özellikler ve Kullanım

### 🤖 Yapay Zeka Chat Asistanı

Ana sayfada **Besin Bilgini** yapay zeka asistanı ile sohbet edebilirsiniz.

**Örnek Sorular:**
```
- "Kahvaltıda ne yemem gerekir?"
- "1500 kalorilik bir diyet planı önerir misin?"
- "Protein kaynakları nelerdir?"
- "Vejetaryen beslenme hakkında bilgi ver"
- "Kilo vermek için ne yapmalıyım?"
```

**Not:** Bu özellik için OpenAI API anahtarı gereklidir!

### 📋 Menü Görüntüleme

- Üst menüden "Menüler" seçeneğine tıklayın
- ⚠️ **Şu an veritabanı bağlı olmadığı için menüler görüntülenemez**
- Veritabanı bağlandığında burada haftalık menüler görünecektir

### 📖 Tarifler

- Üst menüden "Tarifler" seçeneğine tıklayın
- ⚠️ **Şu an veritabanı bağlı olmadığı için tarifler görüntülenemez**
- Veritabanı bağlandığında sağlıklı tarifler burada listelenecektir

### 📝 Makaleler

- Üst menüden "Makaleler" seçeneğine tıklayın
- ⚠️ **Şu an veritabanı bağlı olmadığı için makaleler görüntülenemez**
- Veritabanı bağlandığında beslenme makaleleri burada görünecektir

### 👨‍⚕️ Diyetisyen Paneli

**Diyetisyen** hesabı ile giriş yaptıktan sonra:

1. Üst menüden "Diyetisyen Paneli"ne tıklayın
2. Dashboard sayfasında 3 ana işlem kartı görürsünüz:

#### 📋 Menü Oluşturma
- "Yeni Menü Oluştur" butonuna tıklayın
- Hafta başlangıç tarihini seçin
- Her gün için öğünleri ekleyin:
  - Gün seçin (Pazartesi-Pazar)
  - Öğün tipi seçin (Kahvaltı/Öğle/Akşam)
  - Yemek bilgilerini girin:
    - Yemek adı
    - Açıklama
    - Kalori, Protein, Karbonhidrat, Yağ
    - Malzemeler (virgülle ayırın)
    - Alerjenler (virgülle ayırın)
    - Puanlama (1-5 yıldız)
- "Bu Öğünü Ekle" ile öğünü kaydedin
- Tüm öğünleri ekledikten sonra "Menüyü Kaydet"

⚠️ **Not:** Şu an veritabanı bağlı olmadığı için menü kaydedilemez!

#### 📖 Tarif Ekleme
- "Yeni Tarif Ekle" butonuna tıklayın
- Tarif formunu doldurun

⚠️ **Not:** Şu an veritabanı bağlı olmadığı için tarif kaydedilemez!

#### 📝 Makale Yazma
- "Yeni Makale Yaz" butonuna tıklayın
- Makale formunu doldurun

⚠️ **Not:** Şu an veritabanı bağlı olmadığı için makale kaydedilemez!

## 🔐 Giriş ve Çıkış

### Giriş Yapma
1. Üst sağdan "Giriş Yap" butonuna tıklayın
2. Kullanıcı adı ve şifre girin
3. "Giriş Yap" butonuna tıklayın

### Çıkış Yapma
1. Üst sağdaki "Çıkış Yap" butonuna tıklayın
2. Otomatik olarak ana sayfaya yönlendirilirsiniz

## ⚙️ Yapılandırma

### .env.local Dosyası

Proje kök dizininde `.env.local` dosyası bulunur:

```env
# MongoDB (Şu an kullanılmıyor, ileride kullanılacak)
MONGODB_URI=mongodb://localhost:27017/dietetian-db

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-change-this-in-production

# OpenAI (Chat özelliği için gerekli)
OPENAI_API_KEY=your-openai-api-key-here
```

### OpenAI API Anahtarı Nasıl Alınır?

1. https://platform.openai.com/ adresine gidin
2. Hesap oluşturun veya giriş yapın
3. API Keys bölümüne gidin
4. "Create new secret key" ile yeni anahtar oluşturun
5. Anahtarı kopyalayın ve `.env.local` dosyasına yapıştırın

**Not:** OpenAI API kullanımı ücretlidir. GPT-4 kullanımı için hesabınızda bakiye olması gerekir.

## 🐛 Sık Karşılaşılan Sorunlar

### Chat çalışmıyor
- `.env.local` dosyasında `OPENAI_API_KEY` olduğundan emin olun
- API anahtarının doğru olduğunu kontrol edin
- OpenAI hesabınızda bakiye olduğunu kontrol edin

### Giriş yapamıyorum
- Kullanıcı adlarının tam olarak şöyle olduğundan emin olun:
  - `kullanici` (küçük harflerle)
  - `diyetisyen` (küçük harflerle)
- Şifre: `test123`

### Menüler/Tarifler/Makaleler görünmüyor
- Bu normal! Şu an veritabanı bağlı değil
- Veritabanı bağlandığında bu özellikler çalışmaya başlayacak

### Port 3000 kullanımda
```bash
# Farklı bir port kullanın
npm run dev -- -p 3001
```

## 🔜 Gelecek Özellikler (Veritabanı Bağlandığında)

- ✅ Menü oluşturma ve görüntüleme
- ✅ Tarif ekleme ve arama
- ✅ Makale yazma ve okuma
- ✅ Sohbet geçmişi kaydetme
- ✅ Kullanıcı profil yönetimi
- ✅ Kullanıcı kayıt sistemi

## 📊 Mevcut Durum

| Özellik | Durum | Not |
|---------|--------|-----|
| Giriş/Çıkış | ✅ Çalışıyor | Statik kullanıcılarla |
| Chat AI | ✅ Çalışıyor | OpenAI API key gerekli |
| Menü Görüntüleme | ⏳ Beklemede | Veritabanı gerekli |
| Tarif Görüntüleme | ⏳ Beklemede | Veritabanı gerekli |
| Makale Görüntüleme | ⏳ Beklemede | Veritabanı gerekli |
| Diyetisyen Paneli | ⚠️ Kısmi | UI hazır, kayıt yapamaz |
| Kullanıcı Kaydı | ❌ Kapalı | Veritabanı gerekli |

## 💡 İpuçları

1. **Chat'i Test Edin:** Giriş yaptıktan sonra ana sayfadaki chat'i mutlaka test edin. En önemli özellik!
2. **Diyetisyen Panelini Görün:** Diyetisyen hesabı ile giriş yapıp paneli gezin
3. **Menü Formunu İnceleyin:** Diyetisyen panelinden menü oluşturma formuna bakın
4. **Responsive Tasarım:** Mobil cihazdan da test edin

## 🎨 Ekran Görüntüleri

### Ana Sayfa
- Hero bölümü
- Chat interface (merkezi özellik)
- Özellik kartları
- Test kullanıcı bilgileri

### Login Sayfası
- Kullanıcı adı ve şifre girişi
- Test kullanıcı bilgileri gösterimi

### Diyetisyen Paneli
- Dashboard
- Menü oluşturma formu
- İşlem kartları

---

## 🆘 Yardım

Herhangi bir sorunuz veya sorununuz varsa:
1. README.md dosyasını okuyun
2. BASLANGIC-KILAVUZU.md dosyasına bakın
3. Terminal'de hata mesajlarını kontrol edin
4. Browser console'u kontrol edin (F12)

**İyi Kullanımlar! 🥗**

