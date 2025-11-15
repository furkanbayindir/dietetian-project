import { NextResponse } from 'next/server';

// Development ortamında konfigürasyonu test etmek için
export async function GET() {
  // Production'da bu endpoint'i devre dışı bırak
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Bu endpoint sadece development için.' }, { status: 403 });
  }

  return NextResponse.json({
    status: 'ok',
    config: {
      MONGODB_URI: process.env.MONGODB_URI ? '✅ Tanımlı' : '❌ Tanımlı değil',
      NEXTAUTH_URL: process.env.NEXTAUTH_URL ? '✅ Tanımlı' : '❌ Tanımlı değil',
      NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET ? '✅ Tanımlı' : '❌ Tanımlı değil',
      OPENAI_API_KEY: process.env.OPENAI_API_KEY 
        ? `✅ Tanımlı (${process.env.OPENAI_API_KEY.substring(0, 10)}...)`
        : '❌ Tanımlı değil',
      NODE_ENV: process.env.NODE_ENV,
    },
    note: 'Bu bilgiler sadece development ortamında görünür.',
  });
}

