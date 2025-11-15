import Link from 'next/link';
import ChatInterface from '@/components/chat/ChatInterface';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Yapay Zeka Destekli Diyet Asistanınız
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Kişiselleştirilmiş beslenme tavsiyeleri, haftalık menüler ve sağlıklı
          yaşam için yapay zeka destekli çözümler.
        </p>
      </div>

      {/* Chat Interface - Main Feature */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Besin Bilgini ile Sohbet Edin
        </h2>
        <ChatInterface />
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <Card title="🍽️ Haftalık Menüler">
          <p className="text-gray-600 mb-4">
            Uzman diyetisyenler tarafından hazırlanan, dengeli ve besleyici
            haftalık menü planları.
          </p>
          <Link href="/menu">
            <Button variant="secondary" size="sm">
              Menülere Göz At
            </Button>
          </Link>
        </Card>

        <Card title="📖 Sağlıklı Tarifler">
          <p className="text-gray-600 mb-4">
            Kalori ve besin değerleri belirtilmiş, kolay ve lezzetli sağlıklı
            yemek tarifleri.
          </p>
          <Link href="/recipes">
            <Button variant="secondary" size="sm">
              Tarifleri Keşfet
            </Button>
          </Link>
        </Card>

        <Card title="📝 Bilgilendirici Makaleler">
          <p className="text-gray-600 mb-4">
            Beslenme bilimi, sağlıklı yaşam ve popüler diyetler hakkında
            güncel makaleler.
          </p>
          <Link href="/articles">
            <Button variant="secondary" size="sm">
              Makaleleri Oku
            </Button>
          </Link>
        </Card>
      </div>

      {/* How It Works */}
      <div className="bg-green-50 rounded-lg p-8 mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
          Nasıl Çalışır?
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-4xl mb-3">1️⃣</div>
            <h3 className="text-xl font-semibold mb-2">Kayıt Olun</h3>
            <p className="text-gray-600">
              Ücretsiz hesap oluşturun ve sağlıklı yaşam yolculuğunuza başlayın.
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-3">2️⃣</div>
            <h3 className="text-xl font-semibold mb-2">Sohbet Edin</h3>
            <p className="text-gray-600">
              Yapay zeka asistanımıza sorularınızı sorun, kişiselleştirilmiş
              öneriler alın.
            </p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-3">3️⃣</div>
            <h3 className="text-xl font-semibold mb-2">Sağlıklı Yaşayın</h3>
            <p className="text-gray-600">
              Menüleri takip edin, tarifleri deneyin ve hedeflerinize ulaşın.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Hemen Başlayın!
        </h2>
        <p className="text-lg text-gray-600 mb-6">
          Sağlıklı yaşam yolculuğunuzda size rehberlik edelim.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/register">
            <Button size="lg">Kayıt Ol</Button>
          </Link>
          <Link href="/login">
            <Button variant="secondary" size="lg">
              Giriş Yap
            </Button>
          </Link>
          <Link href="/menu">
            <Button variant="secondary" size="lg">
              Menüleri İncele
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
