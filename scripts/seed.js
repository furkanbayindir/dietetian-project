// Bu script veritabanına örnek veriler ekler
// Kullanım: node scripts/seed.js

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

// MongoDB URI
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/dietetian-db';

if (!process.env.MONGODB_URI) {
  console.warn('⚠️  MONGODB_URI bulunamadı, local MongoDB kullanılıyor...');
}

// Modeller (basitleştirilmiş versiyonlar)
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
});

const MenuSchema = new mongoose.Schema({
  dietitianId: mongoose.Schema.Types.ObjectId,
  weekStartDate: Date,
  meals: Object,
}, { timestamps: true });

const RecipeSchema = new mongoose.Schema({
  title: String,
  description: String,
  ingredients: [String],
  instructions: [String],
  prepTime: Number,
  cookTime: Number,
  servings: Number,
  calories: Number,
  protein: Number,
  carbs: Number,
  fat: Number,
  tags: [String],
  allergens: [String],
  authorId: mongoose.Schema.Types.ObjectId,
}, { timestamps: true });

const ArticleSchema = new mongoose.Schema({
  title: String,
  slug: String,
  content: String,
  excerpt: String,
  category: String,
  tags: [String],
  authorId: mongoose.Schema.Types.ObjectId,
  published: Boolean,
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);
const Menu = mongoose.model('Menu', MenuSchema);
const Recipe = mongoose.model('Recipe', RecipeSchema);
const Article = mongoose.model('Article', ArticleSchema);

async function seed() {
  try {
    console.log('🔌 MongoDB\'ye bağlanılıyor...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ MongoDB bağlantısı başarılı!');

    // Mevcut verileri temizle
    console.log('🧹 Mevcut veriler temizleniyor...');
    await User.deleteMany({});
    await Menu.deleteMany({});
    await Recipe.deleteMany({});
    await Article.deleteMany({});

    // Örnek kullanıcılar
    console.log('👤 Kullanıcılar oluşturuluyor...');
    const hashedPassword = await bcrypt.hash('123456', 10);

    const dietitian = await User.create({
      name: 'Dr. Ayşe Yılmaz',
      email: 'diyetisyen@example.com',
      password: hashedPassword,
      role: 'dietitian',
    });

    const user = await User.create({
      name: 'Mehmet Demir',
      email: 'kullanici@example.com',
      password: hashedPassword,
      role: 'user',
    });

    console.log('✅ Kullanıcılar oluşturuldu!');
    console.log('   Diyetisyen: diyetisyen@example.com / 123456');
    console.log('   Kullanıcı: kullanici@example.com / 123456');

    // Örnek menü
    console.log('📋 Örnek menü oluşturuluyor...');
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    await Menu.create({
      dietitianId: dietitian._id,
      weekStartDate: today,
      meals: {
        monday: {
          breakfast: {
            name: 'Yumurtalı Kahvaltı',
            description: 'Protein açısından zengin, doyurucu kahvaltı',
            calories: 350,
            protein: 18,
            carbs: 35,
            fat: 12,
            ingredients: ['2 yumurta', 'tam buğday ekmeği', 'domates', 'salatalık', 'beyaz peynir'],
            allergens: ['yumurta', 'gluten', 'süt'],
            rating: 5,
          },
          lunch: {
            name: 'Izgara Tavuk Salatası',
            description: 'Hafif ve besleyici öğle yemeği',
            calories: 450,
            protein: 35,
            carbs: 30,
            fat: 15,
            ingredients: ['tavuk göğüs', 'marul', 'domates', 'salatalık', 'zeytinyağı', 'limon'],
            allergens: [],
            rating: 5,
          },
          dinner: {
            name: 'Fırında Somon',
            description: 'Omega-3 açısından zengin akşam yemeği',
            calories: 500,
            protein: 40,
            carbs: 25,
            fat: 22,
            ingredients: ['somon fileto', 'brokoli', 'havuç', 'zeytinyağı', 'limon'],
            allergens: ['balık'],
            rating: 5,
          },
        },
        tuesday: {
          breakfast: {
            name: 'Yulaf Lapası',
            description: 'Enerjik başlangıç için ideal',
            calories: 320,
            protein: 12,
            carbs: 45,
            fat: 8,
            ingredients: ['yulaf', 'süt', 'muz', 'bal', 'ceviz'],
            allergens: ['süt', 'sert kabuklu meyveler'],
            rating: 4,
          },
          lunch: {
            name: 'Mercimek Çorbası ve Bulgur Pilavı',
            description: 'Geleneksel ve sağlıklı',
            calories: 400,
            protein: 15,
            carbs: 60,
            fat: 8,
            ingredients: ['kırmızı mercimek', 'bulgur', 'sebzeler', 'zeytinyağı'],
            allergens: ['gluten'],
            rating: 5,
          },
          dinner: {
            name: 'Sebzeli Köfte',
            description: 'Protein ve sebze dengesi',
            calories: 480,
            protein: 28,
            carbs: 35,
            fat: 18,
            ingredients: ['köfte', 'patates', 'patlıcan', 'biber', 'domates'],
            allergens: [],
            rating: 4,
          },
        },
      },
    });

    console.log('✅ Örnek menü oluşturuldu!');

    // Örnek tarifler
    console.log('📖 Örnek tarifler oluşturuluyor...');
    
    await Recipe.create([
      {
        title: 'Kinoa Salatası',
        description: 'Protein dolu, renkli ve lezzetli salata',
        ingredients: [
          '1 su bardağı kinoa',
          '2 su bardağı su',
          '1 salatalık',
          '2 domates',
          'Taze nane',
          'Limon suyu',
          'Zeytinyağı',
        ],
        instructions: [
          'Kinoayı iyice yıkayın',
          'Suda 15 dakika pişirin',
          'Soğumaya bırakın',
          'Sebzeleri doğrayın',
          'Tüm malzemeleri karıştırın',
          'Limon suyu ve zeytinyağı ile tatlandırın',
        ],
        prepTime: 10,
        cookTime: 15,
        servings: 4,
        calories: 250,
        protein: 8,
        carbs: 35,
        fat: 9,
        tags: ['vegan', 'glutensiz', 'protein'],
        allergens: [],
        authorId: dietitian._id,
      },
      {
        title: 'Fırında Sebzeli Tavuk',
        description: 'Kolay ve sağlıklı bir akşam yemeği',
        ingredients: [
          '4 parça tavuk göğüs',
          '2 patates',
          '2 havuç',
          '1 brokoli',
          'Baharatlar',
          'Zeytinyağı',
        ],
        instructions: [
          'Tavukları marine edin',
          'Sebzeleri doğrayın',
          'Fırın tepsisine dizin',
          '180 derecede 40 dakika pişirin',
        ],
        prepTime: 15,
        cookTime: 40,
        servings: 4,
        calories: 380,
        protein: 35,
        carbs: 28,
        fat: 12,
        tags: ['protein', 'düşük yağ'],
        allergens: [],
        authorId: dietitian._id,
      },
      {
        title: 'Avokadolu Smoothie Bowl',
        description: 'Besleyici ve doyurucu kahvaltı',
        ingredients: [
          '1 avokado',
          '1 muz',
          '1 bardak badem sütü',
          'Bal',
          'Granola',
          'Taze meyveler',
        ],
        instructions: [
          'Avokado ve muzı blenderda karıştırın',
          'Badem sütü ekleyin',
          'Kaseye dökün',
          'Üzerine granola ve meyve ekleyin',
        ],
        prepTime: 10,
        cookTime: 0,
        servings: 2,
        calories: 320,
        protein: 6,
        carbs: 42,
        fat: 18,
        tags: ['vegan', 'kahvaltı', 'sağlıklı yağlar'],
        allergens: ['sert kabuklu meyveler'],
        authorId: dietitian._id,
      },
    ]);

    console.log('✅ Örnek tarifler oluşturuldu!');

    // Örnek makaleler
    console.log('📝 Örnek makaleler oluşturuluyor...');
    
    await Article.create([
      {
        title: 'Sağlıklı Kilo Vermenin 10 Altın Kuralı',
        slug: 'saglikli-kilo-vermenin-10-altin-kurali',
        content: `Kilo vermek, sağlıklı bir yaşam için önemli bir adımdır. İşte size yardımcı olacak 10 altın kural:

1. **Düzenli Öğünler**: Günde 3 ana, 2 ara öğün tüketin.
2. **Bol Su**: Günde en az 2-3 litre su için.
3. **Protein**: Her öğünde protein kaynağı bulundurun.
4. **Sebze ve Meyve**: Günde 5 porsiyon sebze ve meyve tüketin.
5. **Tam Tahıllar**: Beyaz ekmek yerine tam buğday tercih edin.
6. **Düzenli Egzersiz**: Haftada en az 3 gün 30 dakika hareket edin.
7. **Yeterli Uyku**: 7-8 saat kaliteli uyku uyuyun.
8. **Stres Yönetimi**: Stres yemek yemeyin.
9. **Porsiyonu Kontrol**: Küçük tabaklarda yemek yiyin.
10. **Sabırlı Olun**: Sağlıklı kilo verme zaman alır.

Bu kuralları uyguladığınızda, sağlıklı bir şekilde kilo verebilirsiniz.`,
        excerpt: 'Sağlıklı bir şekilde kilo vermek için uygulamanız gereken 10 temel kural.',
        category: 'Kilo Verme',
        tags: ['kilo verme', 'sağlıklı yaşam', 'diyet'],
        authorId: dietitian._id,
        published: true,
      },
      {
        title: 'Protein Nedir ve Neden Önemlidir?',
        slug: 'protein-nedir-ve-neden-onemlidir',
        content: `Protein, vücudumuzun temel yapı taşlarından biridir.

## Proteinin Önemi

- Kas gelişimi ve onarımı
- Bağışıklık sistemi
- Hormon üretimi
- Enzim üretimi

## İyi Protein Kaynakları

**Hayvansal:**
- Tavuk, hindi
- Balık (somon, ton balığı)
- Yumurta
- Süt ürünleri

**Bitkisel:**
- Baklagiller (mercimek, nohut)
- Kinoa
- Tofu
- Fıstık ve fındık

Günlük protein ihtiyacınız vücut ağırlığınızın kg başına 0.8-1.2 gram arasındadır.`,
        excerpt: 'Proteinin vücudumuzdaki önemi ve en iyi protein kaynakları hakkında bilmeniz gerekenler.',
        category: 'Beslenme Bilimi',
        tags: ['protein', 'beslenme', 'kas gelişimi'],
        authorId: dietitian._id,
        published: true,
      },
      {
        title: 'Vejetaryen Beslenme Rehberi',
        slug: 'vejetaryen-beslenme-rehberi',
        content: `Vejetaryen beslenme, doğru planlandığında çok sağlıklı olabilir.

## Dikkat Edilmesi Gerekenler

### Protein
Baklagiller, tofu, tempeh, kinoa gibi bitkisel protein kaynaklarını tüketin.

### B12 Vitamini
Vejetaryenler için en riskli vitamin eksikliğidir. Takviye alınmalıdır.

### Demir
Mercimek, ıspanak ve kuru meyveler iyi kaynaklar. C vitamini ile birlikte tüketin.

### Omega-3
Keten tohumu, ceviz ve chia tohumu tüketin.

## Örnek Günlük Menü

**Kahvaltı:** Yulaf, ceviz, muz
**Öğle:** Mercimek çorbası, bulgur pilavı
**Akşam:** Nohut köftesi, salata
**Ara Öğün:** Fındık, meyve

Dengeli bir vejetaryen diyetle sağlıklı yaşayabilirsiniz!`,
        excerpt: 'Sağlıklı ve dengeli bir vejetaryen diyeti nasıl oluşturulur?',
        category: 'Diyet Türleri',
        tags: ['vejetaryen', 'vegan', 'bitkisel beslenme'],
        authorId: dietitian._id,
        published: true,
      },
    ]);

    console.log('✅ Örnek makaleler oluşturuldu!');

    console.log('\n✅ Tüm örnek veriler başarıyla eklendi!');
    console.log('\n📊 Özet:');
    console.log(`   - ${await User.countDocuments()} kullanıcı`);
    console.log(`   - ${await Menu.countDocuments()} menü`);
    console.log(`   - ${await Recipe.countDocuments()} tarif`);
    console.log(`   - ${await Article.countDocuments()} makale`);
    console.log('\n🚀 Artık projeyi kullanmaya başlayabilirsiniz!');
    console.log('   Diyetisyen hesabı: diyetisyen@example.com / 123456');
    console.log('   Kullanıcı hesabı: kullanici@example.com / 123456\n');

  } catch (error) {
    console.error('❌ Hata:', error);
  } finally {
    await mongoose.connection.close();
    console.log('👋 MongoDB bağlantısı kapatıldı.');
    process.exit(0);
  }
}

seed();

