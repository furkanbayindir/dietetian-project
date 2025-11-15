# 🗄️ MongoDB Kurulum Rehberi

Bu rehber, projenizi MongoDB Atlas (free cluster) ile nasıl bağlayacağınızı adım adım açıklar.

## 📋 Gereksinimler

- MongoDB Atlas hesabı (ücretsiz)
- Node.js ve npm yüklü
- Proje bağımlılıkları yüklü (`npm install`)

## 🚀 Kurulum Adımları

### 1. MongoDB Atlas Connection String'inizi Alın

1. [MongoDB Atlas](https://cloud.mongodb.com) hesabınıza giriş yapın
2. Sol menüden **"Database"** seçin
3. Cluster'ınızın yanındaki **"Connect"** butonuna tıklayın
4. **"Connect your application"** seçeneğini seçin
5. **Driver**: "Node.js" seçin
6. **Version**: En güncel sürümü seçin
7. Connection string'i kopyalayın, örneğin:
   ```
   mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### 2. .env.local Dosyası Oluşturun

Proje kök dizininde `.env.local` dosyası oluşturun:

```bash
# Proje kök dizininde
touch .env.local
```

### 3. Çevre Değişkenlerini Ekleyin

`.env.local` dosyasını açın ve aşağıdaki içeriği ekleyin:

```env
# MongoDB Bağlantı Bilgileri
# Not: <password> kısmını kendi şifrenizle değiştirin
# Not: Veritabanı adını eklemeyi unutmayın (örn: /dietitian-app)
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/dietitian-app?retryWrites=true&w=majority

# NextAuth Yapılandırması
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-generated-secret-here

# OpenAI API Key (chatbot için)
OPENAI_API_KEY=your-openai-api-key-here
```

**Önemli Notlar:**
- `<password>` yerine MongoDB şifrenizi yazın
- Connection string'e veritabanı adını ekleyin (örn: `/dietitian-app`)
- Şifrenizde özel karakterler varsa URL encode edin

### 4. NEXTAUTH_SECRET Oluşturun

Güvenli bir secret key oluşturmak için terminalde:

```bash
openssl rand -base64 32
```

Çıktıyı kopyalayıp `.env.local` dosyasındaki `NEXTAUTH_SECRET` değerine yapıştırın.

### 5. MongoDB Atlas IP Whitelist Ayarı

MongoDB Atlas'ta IP adresinizi whitelist'e ekleyin:

1. MongoDB Atlas Dashboard'da **"Network Access"** sekmesine gidin
2. **"Add IP Address"** butonuna tıklayın
3. **Seçenekler:**
   - **Geliştirme için**: "Allow Access from Anywhere" (0.0.0.0/0)
   - **Production için**: Sadece sunucu IP'nizi ekleyin
4. **Confirm** butonuna tıklayın

⚠️ **Güvenlik Uyarısı**: Production'da mutlaka belirli IP'leri whitelist'e ekleyin!

### 6. Veritabanı Kullanıcısı Oluşturun

Eğer henüz oluşturmadıysanız:

1. **"Database Access"** sekmesine gidin
2. **"Add New Database User"** butonuna tıklayın
3. Kullanıcı adı ve şifre belirleyin
4. **Database User Privileges**: "Read and write to any database" seçin
5. **Add User** butonuna tıklayın

### 7. Sunucuyu Yeniden Başlatın

Çevre değişkenleri yüklenmesi için development sunucusunu yeniden başlatın:

```bash
# Mevcut sunucuyu durdurun (Ctrl+C)
# Sonra yeniden başlatın
npm run dev
```

## ✅ Bağlantıyı Test Edin

### Yöntem 1: Konfigürasyon Kontrolü

Tarayıcınızda şu URL'i açın:
```
http://localhost:3000/api/test-config
```

Tüm değişkenlerin "✅ Tanımlı" olarak göründüğünden emin olun.

### Yöntem 2: Veritabanı Bağlantısı Testi

Tarayıcınızda şu URL'i açın:
```
http://localhost:3000/api/test-db
```

Başarılı bağlantı mesajı görmelisiniz:
```json
{
  "success": true,
  "message": "✅ MongoDB bağlantısı başarılı!",
  "details": {
    "status": "connected",
    "host": "cluster0.xxxxx.mongodb.net",
    "name": "dietitian-app",
    "readyState": 1
  }
}
```

## 🐛 Sorun Giderme

### Hata: "MONGODB_URI environment variable is not defined"

**Çözüm:**
1. `.env.local` dosyasının proje kök dizininde olduğundan emin olun
2. Dosya adının tam olarak `.env.local` olduğunu kontrol edin
3. Sunucuyu yeniden başlatın

### Hata: "MongoServerError: bad auth"

**Çözüm:**
1. Kullanıcı adı ve şifrenin doğru olduğunu kontrol edin
2. Şifrede özel karakterler varsa URL encode edin:
   - `@` → `%40`
   - `#` → `%23`
   - `/` → `%2F`
3. MongoDB Atlas'ta kullanıcının oluşturulduğundan emin olun

### Hata: "MongoServerError: IP not in whitelist"

**Çözüm:**
1. MongoDB Atlas → Network Access
2. IP adresinizi ekleyin veya "Allow Access from Anywhere" seçin
3. Birkaç dakika bekleyin (whitelist güncellemesi zaman alabilir)

### Hata: "Connection timeout"

**Çözüm:**
1. İnternet bağlantınızı kontrol edin
2. Firewall ayarlarını kontrol edin
3. Connection string'in doğru olduğundan emin olun

## 📚 Veritabanı Yapısı

Projede şu koleksiyonlar kullanılıyor:

- **users**: Kullanıcı bilgileri
- **menus**: Diyetisyen tarafından oluşturulan menüler
- **recipes**: Tarifler
- **articles**: Makaleler
- **chathistories**: Chatbot geçmişi

## 🔐 Güvenlik İpuçları

1. **Asla** `.env.local` dosyasını Git'e commit etmeyin
2. Production'da güçlü `NEXTAUTH_SECRET` kullanın
3. MongoDB şifrelerinde güçlü şifreler kullanın
4. Production'da IP whitelist'i kısıtlayın
5. Database user'a sadece gerekli yetkileri verin

## 📦 Seed Data (Örnek Veri) Ekleme

Veritabanınıza örnek veriler eklemek için:

```bash
npm run seed
```

Bu komut `scripts/seed.js` dosyasını çalıştırır ve örnek kullanıcı, menü ve tarif verilerini ekler.

## 🎉 Başarılı Kurulum

Tebrikler! MongoDB bağlantınız kuruldu. Artık:

- ✅ Kullanıcılar kayıt olabilir ve giriş yapabilir
- ✅ Diyetisyenler menü oluşturabilir
- ✅ Chatbot kullanıcılarla konuşabilir
- ✅ Tüm veriler MongoDB'de saklanır

## 📞 Yardım

Sorun yaşarsanız:
1. `SORUN-GIDERME.md` dosyasına bakın
2. MongoDB Atlas dökümanlarını inceleyin
3. Konsol loglarını kontrol edin

---

**Not**: Bu döküman sadece development ortamı için hazırlanmıştır. Production deployment için ek güvenlik önlemleri gerekebilir.

