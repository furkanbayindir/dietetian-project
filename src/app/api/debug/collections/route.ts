import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import Menu from '@/models/Menu';
import Recipe from '@/models/Recipe';
import Article from '@/models/Article';

// Veritabanı verilerini görüntüleme (sadece development)
export async function GET() {
  // Production'da bu endpoint'i devre dışı bırak
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Bu endpoint sadece development için.' }, { status: 403 });
  }

  try {
    await dbConnect();

    // Tüm verileri çek (şifreleri hariç tut)
    const users = await User.find({}).select('-password').lean();
    const menus = await Menu.find({}).lean();
    const recipes = await Recipe.find({}).lean();
    const articles = await Article.find({}).lean();

    // Sayıları hesapla
    const counts = {
      users: await User.countDocuments(),
      menus: await Menu.countDocuments(),
      recipes: await Recipe.countDocuments(),
      articles: await Article.countDocuments(),
    };

    return NextResponse.json({
      success: true,
      message: '✅ Veritabanı verileri',
      counts,
      data: {
        users,
        menus,
        recipes,
        articles,
      },
    });
  } catch (error) {
    console.error('Veritabanı okuma hatası:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Bilinmeyen hata',
    }, { status: 500 });
  }
}

