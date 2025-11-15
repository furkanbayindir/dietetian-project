import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';

// MongoDB bağlantısını test etmek için
export async function GET() {
  // Production'da bu endpoint'i devre dışı bırak
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Bu endpoint sadece development için.' }, { status: 403 });
  }

  try {
    // MongoDB'ye bağlan
    const mongoose = await dbConnect();
    
    // Bağlantı durumunu kontrol et
    const connectionState = mongoose.connection.readyState;
    const states = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting',
    };

    return NextResponse.json({
      success: true,
      message: '✅ MongoDB bağlantısı başarılı!',
      details: {
        status: states[connectionState as keyof typeof states],
        host: mongoose.connection.host,
        name: mongoose.connection.name,
        readyState: connectionState,
      },
    });
  } catch (error) {
    console.error('MongoDB bağlantı hatası:', error);
    return NextResponse.json({
      success: false,
      message: '❌ MongoDB bağlantısı başarısız!',
      error: error instanceof Error ? error.message : 'Bilinmeyen hata',
      help: [
        '1. .env.local dosyasının olduğundan emin olun',
        '2. MONGODB_URI değişkeninin doğru tanımlandığından emin olun',
        '3. MongoDB Atlas\'ta IP adresinizin whitelist\'e eklendiğinden emin olun',
        '4. Kullanıcı adı ve şifrenin doğru olduğundan emin olun',
        '5. Sunucuyu yeniden başlatın (npm run dev)',
      ],
    }, { status: 500 });
  }
}

