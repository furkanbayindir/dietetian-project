import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// .env.local dosyasını oku
function getEnvVariable(varName) {
  try {
    const envPath = path.join(__dirname, '..', '.env.local');
    const envContent = fs.readFileSync(envPath, 'utf8');
    const lines = envContent.split('\n');
    
    for (const line of lines) {
      if (line.trim().startsWith(varName + '=')) {
        const value = line.substring(line.indexOf('=') + 1).trim();
        // Tırnakları kaldır
        return value.replace(/^["']|["']$/g, '');
      }
    }
  } catch (error) {
    console.error('❌ .env.local dosyası okunamadı:', error.message);
  }
  return null;
}

const MONGODB_URI = getEnvVariable('MONGODB_URI');

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI bulunamadı!');
  process.exit(1);
}

console.log('🔍 MongoDB URI bulundu:', MONGODB_URI.substring(0, 30) + '...');

// Menu Schema
const MealSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  calories: { type: Number, required: true },
  portion: String,
  protein: Number,
  carbs: Number,
  fat: Number,
  ingredients: [String],
  allergens: [String],
  rating: { type: Number, min: 0, max: 5 },
  imageUrl: String,
  day: String,
  mealType: String,
});

const DayMenuSchema = new mongoose.Schema({
  breakfast: [MealSchema],
  lunch: [MealSchema],
  dinner: [MealSchema],
  snacks: [MealSchema],
});

const MenuSchema = new mongoose.Schema(
  {
    dietitianId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    dietitianName: String,
    weekStartDate: {
      type: Date,
      required: true,
    },
    meals: {
      monday: DayMenuSchema,
      tuesday: DayMenuSchema,
      wednesday: DayMenuSchema,
      thursday: DayMenuSchema,
      friday: DayMenuSchema,
      saturday: DayMenuSchema,
      sunday: DayMenuSchema,
    },
  },
  {
    timestamps: true,
  }
);

const Menu = mongoose.models.Menu || mongoose.model('Menu', MenuSchema);

async function migrateMenus() {
  try {
    console.log('🔄 MongoDB bağlantısı kuruluyor...');
    await mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    });
    console.log('✅ MongoDB bağlantısı başarılı!');

    // JSON dosyasını oku
    const menusPath = path.join(__dirname, '..', 'data', 'menus.json');
    
    if (!fs.existsSync(menusPath)) {
      console.log('❌ menus.json dosyası bulunamadı!');
      process.exit(1);
    }

    const menusData = JSON.parse(fs.readFileSync(menusPath, 'utf8'));
    console.log(`📂 ${menusData.length} menü bulundu.`);

    // Mevcut menüleri kontrol et
    const existingCount = await Menu.countDocuments();
    console.log(`📊 Veritabanında ${existingCount} menü var.`);

    if (existingCount > 0) {
      console.log('🔄 Mevcut menüler siliniyor...');
      await Menu.deleteMany({});
      console.log('✅ Mevcut menüler silindi.');
    }

    // Menüleri ekle
    let successCount = 0;
    let errorCount = 0;

    for (const menuData of menusData) {
      try {
        // dietitianId'yi ObjectId'ye çevir
        const newMenu = new Menu({
          dietitianId: new mongoose.Types.ObjectId(menuData.dietitianId),
          dietitianName: menuData.dietitianName,
          weekStartDate: new Date(menuData.weekStartDate),
          meals: menuData.meals,
          createdAt: menuData.createdAt ? new Date(menuData.createdAt) : new Date(),
          updatedAt: menuData.updatedAt ? new Date(menuData.updatedAt) : new Date(),
        });

        await newMenu.save();
        successCount++;
        console.log(`✅ Menü eklendi: ${menuData.weekStartDate} - ${menuData.dietitianName}`);
      } catch (error) {
        errorCount++;
        console.error(`❌ Menü eklenirken hata: ${menuData.weekStartDate}`, error.message);
      }
    }

    console.log('\n📊 Migration Özeti:');
    console.log(`✅ Başarılı: ${successCount}`);
    console.log(`❌ Hatalı: ${errorCount}`);
    console.log(`📦 Toplam: ${menusData.length}`);

    // Doğrulama
    const finalCount = await Menu.countDocuments();
    console.log(`\n✅ Veritabanında toplam ${finalCount} menü var.`);

    // Örnek menü göster
    const sampleMenu = await Menu.findOne();
    if (sampleMenu) {
      console.log('\n📋 Örnek Menü:');
      console.log(`  ID: ${sampleMenu._id}`);
      console.log(`  Diyetisyen: ${sampleMenu.dietitianName}`);
      console.log(`  Tarih: ${sampleMenu.weekStartDate}`);
      console.log(`  Pazartesi Öğle Yemeği: ${sampleMenu.meals.monday.lunch?.length || 0} öğe`);
    }

  } catch (error) {
    console.error('❌ Migration hatası:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\n👋 MongoDB bağlantısı kapatıldı.');
  }
}

// Scripti çalıştır
migrateMenus();

