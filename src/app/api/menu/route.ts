import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Menu from '@/models/Menu';

// Menü listesini getir
export async function GET(request: Request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const weekStartDate = searchParams.get('weekStartDate');

    let query: any = {};

    // Tarih filtresi
    if (weekStartDate) {
      query.weekStartDate = new Date(weekStartDate);
    }

    // Menüleri getir ve tarihe göre sırala (en yeni önce)
    const menus = await Menu.find(query)
      .populate('dietitianId', 'name email')
      .sort({ weekStartDate: -1 })
      .lean();

    return NextResponse.json({ menus });
  } catch (error) {
    console.error('Get menus error:', error);
    return NextResponse.json(
      { error: 'Menüler alınırken bir hata oluştu' },
      { status: 500 }
    );
  }
}

// Yeni menü oluştur (sadece diyetisyenler)
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== 'dietitian') {
      return NextResponse.json(
        { error: 'Bu işlem için diyetisyen yetkisi gerekiyor' },
        { status: 403 }
      );
    }

    await dbConnect();

    const data = await request.json();

    // Yeni menü oluştur
    const newMenu = await Menu.create({
      dietitianId: session.user.id,
      dietitianName: session.user.name,
      ...data,
    });

    return NextResponse.json(
      { message: 'Menü başarıyla oluşturuldu', menu: newMenu },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create menu error:', error);
    return NextResponse.json(
      { error: 'Menü oluşturulurken bir hata oluştu' },
      { status: 500 }
    );
  }
}
