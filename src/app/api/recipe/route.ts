import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Recipe from '@/models/Recipe';

// Tarifleri getir (arama ve filtreleme ile)
export async function GET(request: Request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const tags = searchParams.get('tags')?.split(',');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    let query: any = {};

    if (search) {
      query.$text = { $search: search };
    }

    if (tags && tags.length > 0) {
      query.tags = { $in: tags };
    }

    const recipes = await Recipe.find(query)
      .populate('authorId', 'name')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Recipe.countDocuments(query);

    return NextResponse.json({
      recipes,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get recipes error:', error);
    return NextResponse.json(
      { error: 'Tarifler alınırken bir hata oluştu' },
      { status: 500 }
    );
  }
}

// Yeni tarif oluştur (diyetisyenler için)
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== 'dietitian') {
      return NextResponse.json(
        { error: 'Bu işlem için diyetisyen yetkisi gerekiyor' },
        { status: 403 }
      );
    }

    const data = await request.json();

    await dbConnect();

    const recipe = await Recipe.create({
      ...data,
      authorId: session.user.id,
    });

    return NextResponse.json(
      { message: 'Tarif başarıyla oluşturuldu', recipe },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create recipe error:', error);
    return NextResponse.json(
      { error: 'Tarif oluşturulurken bir hata oluştu' },
      { status: 500 }
    );
  }
}

