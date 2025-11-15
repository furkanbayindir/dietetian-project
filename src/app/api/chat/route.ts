import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getChatCompletion } from '@/lib/openai';

// Geçici sohbet geçmişi (memory'de, veritabanı bağlanana kadar)
const chatHistories = new Map<string, any[]>();

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Oturum açmanız gerekiyor' }, { status: 401 });
    }

    const { message } = await request.json();

    if (!message) {
      return NextResponse.json({ error: 'Mesaj gereklidir' }, { status: 400 });
    }

    // Kullanıcı bağlamını oluştur (statik kullanıcı için basit)
    const userContext = `
Kullanıcı Adı: ${session.user.name}
Kullanıcı Tipi: ${session.user.role === 'dietitian' ? 'Diyetisyen' : 'Kullanıcı'}
    `.trim();

    // Geçmiş sohbeti al
    const userId = session.user.id;
    let messages = chatHistories.get(userId) || [];

    // Kullanıcı mesajını ekle
    messages.push({
      role: 'user',
      content: message,
      timestamp: new Date(),
    });

    // OpenAI'dan yanıt al
    const chatMessages = messages.map((msg) => ({
      role: msg.role as 'user' | 'assistant',
      content: msg.content,
    }));

    const aiResponse = await getChatCompletion(chatMessages, userContext);

    // AI yanıtını ekle
    messages.push({
      role: 'assistant',
      content: aiResponse || 'Üzgünüm, bir yanıt oluşturamadım.',
      timestamp: new Date(),
    });

    // Geçmişi güncelle (son 20 mesajı tut)
    if (messages.length > 20) {
      messages = messages.slice(-20);
    }
    chatHistories.set(userId, messages);

    return NextResponse.json({
      message: aiResponse,
      conversationId: userId,
    });
  } catch (error: any) {
    console.error('Chat API error:', error);
    
    let errorMessage = 'Mesaj gönderilirken bir hata oluştu';
    
    // OpenAI API hatalarını yakala
    if (error?.message?.includes('API key')) {
      errorMessage = 'OpenAI API anahtarı geçersiz. Lütfen .env.local dosyasını kontrol edin.';
    } else if (error?.status === 401) {
      errorMessage = 'OpenAI API anahtarı yetkisiz. API key\'inizi kontrol edin.';
    } else if (error?.status === 429) {
      errorMessage = 'OpenAI API rate limit aşıldı. Lütfen biraz bekleyin.';
    } else if (error?.status === 402 || error?.message?.includes('quota')) {
      errorMessage = 'OpenAI API kotanız dolmuş. Hesabınıza bakiye yüklemeniz gerekiyor.';
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

// Sohbet geçmişini getir
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Oturum açmanız gerekiyor' }, { status: 401 });
    }

    const userId = session.user.id;
    const messages = chatHistories.get(userId) || [];

    return NextResponse.json({
      messages,
      conversationId: userId,
    });
  } catch (error) {
    console.error('Get chat history error:', error);
    return NextResponse.json(
      { error: 'Sohbet geçmişi alınırken bir hata oluştu' },
      { status: 500 }
    );
  }
}

