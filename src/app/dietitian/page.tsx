'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function DietitianDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (session?.user.role !== 'dietitian') {
      router.push('/');
    }
  }, [session, status, router]);

  if (status === 'loading') {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <p className="text-center">Yükleniyor...</p>
      </div>
    );
  }

  if (session?.user.role !== 'dietitian') {
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Diyetisyen Paneli
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <Card title="👥 Kullanıcı Yönetimi">
          <p className="text-gray-600 mb-4">
            Kullanıcıları görüntüleyin, ekleyin, düzenleyin veya silin.
          </p>
          <Link href="/dietitian/users">
            <Button className="w-full">Kullanıcıları Yönet</Button>
          </Link>
        </Card>

        <Card title="📋 Menü Yönetimi">
          <p className="text-gray-600 mb-4">
            Haftalık menüler oluşturun, yemekleri düzenleyin ve puanlayın.
          </p>
          <Link href="/dietitian/menu/create">
            <Button className="w-full">Yeni Menü Oluştur</Button>
          </Link>
        </Card>

        <Card title="📖 Tarif Yönetimi">
          <p className="text-gray-600 mb-4">
            Sağlıklı tarifler ekleyin ve mevcut tarifleri düzenleyin.
          </p>
          <Link href="/dietitian/recipe/create">
            <Button className="w-full">Yeni Tarif Ekle</Button>
          </Link>
        </Card>

        <Card title="📝 Makale Yönetimi">
          <p className="text-gray-600 mb-4">
            Beslenme ve sağlıklı yaşam hakkında makaleler yazın.
          </p>
          <Link href="/dietitian/article/create">
            <Button className="w-full">Yeni Makale Yaz</Button>
          </Link>
        </Card>
      </div>

      <Card title="Hoş Geldiniz!">
        <p className="text-gray-600">
          Diyetisyen panelinize hoş geldiniz, <strong>{session.user.name}</strong>!
        </p>
        <p className="text-gray-600 mt-2">
          Bu panelden kullanıcıları yönetebilir, menüler oluşturabilir, tarifler ekleyebilir 
          ve makaleler yazabilirsiniz.
        </p>
      </Card>
    </div>
  );
}

