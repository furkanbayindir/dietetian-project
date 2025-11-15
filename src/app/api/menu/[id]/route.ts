import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import dbConnect from '@/lib/mongodb';
import Menu from '@/models/Menu';
import mongoose from 'mongoose';

// Belirli bir menüyü getir
export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params;
    await dbConnect();
    
    console.log('Aranan ID:', params.id);
    
    // ID geçerli mi kontrol et
    if (!mongoose.Types.ObjectId.isValid(params.id)) {
      return NextResponse.json({ error: 'Geçersiz menü ID' }, { status: 400 });
    }

    const menu = await Menu.findById(params.id)
      .populate('dietitianId', 'name email')
      .lean();

    if (!menu) {
      return NextResponse.json({ error: 'Menü bulunamadı' }, { status: 404 });
    }

    return NextResponse.json({ menu });
  } catch (error) {
    console.error('Get menu error:', error);
    return NextResponse.json(
      { error: 'Menü alınırken bir hata oluştu' },
      { status: 500 }
    );
  }
}

// Menüyü güncelle (sadece oluşturan diyetisyen)
export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params;
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== 'dietitian') {
      return NextResponse.json(
        { error: 'Bu işlem için diyetisyen yetkisi gerekiyor' },
        { status: 403 }
      );
    }

    await dbConnect();

    // ID geçerli mi kontrol et
    if (!mongoose.Types.ObjectId.isValid(params.id)) {
      return NextResponse.json({ error: 'Geçersiz menü ID' }, { status: 400 });
    }

    const menu = await Menu.findById(params.id);

    if (!menu) {
      return NextResponse.json({ error: 'Menü bulunamadı' }, { status: 404 });
    }

    // Diyetisyen ID kontrolü
    const menuDietitianId = String(menu.dietitianId);
    const sessionUserId = String(session.user.id);
    
    if (menuDietitianId !== sessionUserId) {
      return NextResponse.json(
        { error: 'Bu menüyü güncelleme yetkiniz yok' },
        { status: 403 }
      );
    }

    const data = await request.json();
    
    // Menüyü güncelle
    const updatedMenu = await Menu.findByIdAndUpdate(
      params.id,
      { ...data },
      { new: true, runValidators: true }
    );

    return NextResponse.json({
      message: 'Menü başarıyla güncellendi',
      menu: updatedMenu,
    });
  } catch (error) {
    console.error('Update menu error:', error);
    return NextResponse.json(
      { error: 'Menü güncellenirken bir hata oluştu' },
      { status: 500 }
    );
  }
}

// Menüyü sil (sadece oluşturan diyetisyen)
export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params;
    const session = await getServerSession(authOptions);

    if (!session?.user || session.user.role !== 'dietitian') {
      return NextResponse.json(
        { error: 'Bu işlem için diyetisyen yetkisi gerekiyor' },
        { status: 403 }
      );
    }

    await dbConnect();

    // ID geçerli mi kontrol et
    if (!mongoose.Types.ObjectId.isValid(params.id)) {
      return NextResponse.json({ error: 'Geçersiz menü ID' }, { status: 400 });
    }

    const menu = await Menu.findById(params.id);

    if (!menu) {
      return NextResponse.json({ error: 'Menü bulunamadı' }, { status: 404 });
    }

    // Diyetisyen ID kontrolü
    const menuDietitianId = String(menu.dietitianId);
    const sessionUserId = String(session.user.id);
    
    if (menuDietitianId !== sessionUserId) {
      return NextResponse.json(
        { error: 'Bu menüyü silme yetkiniz yok' },
        { status: 403 }
      );
    }

    await Menu.findByIdAndDelete(params.id);

    return NextResponse.json({ message: 'Menü başarıyla silindi' });
  } catch (error) {
    console.error('Delete menu error:', error);
    return NextResponse.json(
      { error: 'Menü silinirken bir hata oluştu' },
      { status: 500 }
    );
  }
}
