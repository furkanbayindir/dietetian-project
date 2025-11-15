# 🤖 Chatbot Test Kılavuzu

## ✅ Ön Kontroller

### 1. .env.local Dosyasını Kontrol Edin

Proje kök dizininde `.env.local` dosyasının olduğundan ve şu satırları içerdiğinden emin olun:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-change-this-in-production
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxx
```

**Önemli:** 
- `OPENAI_API_KEY` satırındaki değer `sk-` ile başlamalı
- API key'de boşluk olmamalı
- Satır sonunda noktalı virgül veya fazladan karakter olmamalı

### 2. Konfigürasyonu Test Edin

Sunucu çalışırken tarayıcıda şu URL'yi açın:
```
http://localhost:3000/api/test-config
```

Şöyle bir yanıt görmelisiniz:
```json
{
  "status": "ok",
  "config": {
    "MONGODB_URI": "✅ Tanımlı",
    "NEXTAUTH_URL": "✅ Tanımlı",
    "NEXTAUTH_SECRET": "✅ Tanımlı",
    "OPENAI_API_KEY": "✅ Tanımlı (sk-proj-ab...)",
    "NODE_ENV": "development"
  }
}
```

❌ Eğer `OPENAI_API_KEY` satırında "❌ Tanımlı değil" görüyorsanız:
1. `.env.local` dosyasını kontrol edin
2. Sunucuyu yeniden başlatın: `Ctrl+C` ve `npm run dev`

## 🚀 Chatbot'u Test Etme Adımları

### Adım 1: Sunucuyu Başlatın
```bash
npm run dev
```

### Adım 2: Giriş Yapın
1. http://localhost:3000/login adresine gidin
2. Aşağıdaki bilgilerle giriş yapın:
   - **Kullanıcı Adı:** `kullanici` veya `diyetisyen`
   - **Şifre:** `test123`

### Adım 3: Ana Sayfaya Gidin
1. Giriş yaptıktan sonra otomatik olarak ana sayfaya yönlendirileceksiniz
2. Sayfanın ortasında "Besin Bilgini ile Sohbet Edin" bölümünü göreceksiniz

### Adım 4: Chat'i Test Edin

**Test Soruları:**

1. **Basit Soru:**
   ```
   Merhaba
   ```
   Beklenen: Karşılama mesajı

2. **Beslenme Sorusu:**
   ```
   Kahvaltıda ne yemeliyim?
   ```
   Beklenen: Kahvaltı önerileri

3. **Kalori Sorusu:**
   ```
   500 kalorilik bir akşam yemeği öner
   ```
   Beklenen: Kalori bilgisiyle öneriler

4. **Detaylı Soru:**
   ```
   Protein kaynaklarını detaylı anlat
   ```
   Beklenen: Protein hakkında bilgi

5. **Türk Mutfağı:**
   ```
   Türk mutfağından sağlıklı yemekler öner
   ```
   Beklenen: Türk mutfağına uygun öneriler

## ❌ Sorun Giderme

### Hata: "OpenAI API anahtarı geçersiz"

**Çözüm:**
1. `.env.local` dosyasını açın
2. `OPENAI_API_KEY` değerinin doğru olduğundan emin olun
3. API key'in başında/sonunda boşluk olmadığını kontrol edin
4. Sunucuyu yeniden başlatın:
   ```bash
   Ctrl+C
   npm run dev
   ```

### Hata: "OpenAI API kotanız dolmuş"

**Çözüm:**
1. https://platform.openai.com/account/billing adresine gidin
2. Hesabınıza bakiye ekleyin
3. API key'inizin aktif olduğunu kontrol edin

### Hata: "API rate limit aşıldı"

**Çözüm:**
- Çok sık mesaj göndermişsiniz
- 1 dakika bekleyin ve tekrar deneyin
- Veya daha yüksek limit'li bir plan alın

### Chat açılmıyor / Görünmüyor

**Kontroller:**
1. Giriş yaptığınızdan emin olun
2. Ana sayfada olduğunuzdan emin olun
3. Tarayıcı console'unu açın (F12) ve hata kontrolü yapın
4. Sayfayı yenileyin (F5)

### Loading göstergesi sonsuz dönüyor

**Çözüm:**
1. Tarayıcı console'unda (F12) hata mesajını kontrol edin
2. Network sekmesinde `/api/chat` isteğini kontrol edin
3. Sunucu terminal'inde hata mesajlarını okuyun

## 📊 Chatbot Özellikleri

### ✅ Çalışan Özellikler

- ✅ Giriş yapınca chat aktif oluyor
- ✅ Mesaj gönderme ve alma
- ✅ Sohbet geçmişi (sayfa yenileyene kadar)
- ✅ Loading animasyonu
- ✅ Hata mesajları
- ✅ Scroll otomatik aşağı gidiyor
- ✅ Türkçe yanıtlar

### 🔄 Sohbet Geçmişi

**Not:** Şu anda sohbet geçmişi **memory'de** tutuluyor (veritabanı olmadığı için).

**Bu şu anlama gelir:**
- ✅ Aynı oturumda geçmiş mesajlar görünür
- ✅ Son 20 mesaj hatırlanır
- ❌ Sayfa yenilenince geçmiş kaybolur
- ❌ Sunucu yeniden başlatılınca geçmiş kaybolur

**Veritabanı bağlandığında:**
- Geçmiş kalıcı olarak kaydedilecek
- Çıkış yapıp geri girseniz bile geçmişiniz kalacak

## 💡 İpuçları

1. **İlk mesaj:** "Merhaba" veya "Kendini tanıt" ile başlayın
2. **Açık sorular:** "X hakkında bilgi ver" yerine "X nedir ve faydaları nelerdir?" diye sorun
3. **Detay isteyin:** "Daha fazla detay verir misin?" diye sorabilirsiniz
4. **Kalori bilgisi:** Kalori istediğinizde genelde verir
5. **Türk mutfağı:** Türk yemekleri konusunda iyi bilgiye sahip

## 🎯 Beklenen Davranış

### Yapay Zeka "Besin Bilgini":

✅ **Yapmalı:**
- Beslenme ve diyet konularında bilgi vermek
- Pratik öneriler sunmak
- Kalori ve besin değerleri belirtmek
- Türk mutfağına uygun öneriler vermek
- Pozitif ve destekleyici olmak
- Her yanıtın sonunda tıbbi tavsiye uyarısı vermek

❌ **Yapmamalı:**
- Tıbbi teşhis koymak
- Hastalık tedavisi önermek
- İlaç tavsiyesi vermek

## 🔧 Teknik Detaylar

### Kullanılan Model
- Model: `gpt-4o-mini` (hızlı ve ekonomik)
- Max tokens: 1500
- Temperature: 0.7
- Dil: Türkçe

### API Kullanımı
Her mesaj yaklaşık:
- Input: ~500-1000 token
- Output: ~500-1000 token
- Toplam: ~1000-2000 token per mesaj

**Maliyet (yaklaşık):**
- gpt-4o-mini: $0.00015/1K input, $0.0006/1K output
- 10 mesaj: ~$0.01-0.02
- 100 mesaj: ~$0.10-0.20

## ✅ Test Checklist

Test etmek için bu adımları takip edin:

- [ ] `.env.local` dosyası mevcut ve dolu
- [ ] `/api/test-config` endpoint'i ✅ gösteriyor
- [ ] Sunucu çalışıyor (`npm run dev`)
- [ ] Giriş yapabiliyorum
- [ ] Ana sayfada chat görünüyor
- [ ] "Merhaba" mesajı gönderiyorum → Yanıt alıyorum
- [ ] "Kahvaltı önerisi" soruyorum → Öneri alıyorum
- [ ] Sohbet geçmişi görünüyor
- [ ] Loading animasyonu çalışıyor
- [ ] Scroll otomatik aşağı gidiyor

Tüm maddeler ✅ ise **chatbot başarıyla çalışıyor!** 🎉

---

**Son Not:** Herhangi bir sorun yaşarsanız:
1. Terminal'deki hata mesajlarını okuyun
2. Tarayıcı console'unu kontrol edin (F12)
3. `/api/test-config` endpoint'ini kontrol edin
4. Sunucuyu yeniden başlatın

