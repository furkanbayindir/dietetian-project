'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function DebugPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">🔍 Debug Bilgileri</h1>

      <Card className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Oturum Durumu</h2>
        <div className="space-y-2 text-sm font-mono">
          <p><strong>Status:</strong> {status}</p>
          <p><strong>Session var mı?:</strong> {session ? '✅ Evet' : '❌ Hayır'}</p>
          {session && (
            <>
              <p><strong>Kullanıcı ID:</strong> {session.user?.id}</p>
              <p><strong>İsim:</strong> {session.user?.name}</p>
              <p><strong>Email:</strong> {session.user?.email}</p>
              <p><strong>Rol:</strong> {session.user?.role}</p>
            </>
          )}
        </div>
      </Card>

      <Card className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Durum Açıklaması</h2>
        {status === 'loading' && (
          <p className="text-yellow-600">⏳ Oturum yükleniyor...</p>
        )}
        {status === 'unauthenticated' && (
          <div>
            <p className="text-red-600 mb-4">❌ Giriş yapılmamış!</p>
            <Button onClick={() => router.push('/login')}>
              Giriş Sayfasına Git
            </Button>
          </div>
        )}
        {status === 'authenticated' && (
          <div>
            <p className="text-green-600 mb-2">✅ Giriş yapılmış!</p>
            <p className="text-sm text-gray-600">
              Chat artık çalışmalı. Ana sayfaya gidip test edin.
            </p>
          </div>
        )}
      </Card>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Test Adımları</h2>
        <ol className="list-decimal list-inside space-y-2 text-sm">
          <li>Eğer "Status: unauthenticated" görüyorsanız, giriş yapın</li>
          <li>Giriş yaptıktan sonra bu sayfayı yenileyin</li>
          <li>"Status: authenticated" görmeli ve kullanıcı bilgileri çıkmalı</li>
          <li>Ana sayfaya gidin ve chat'i test edin</li>
        </ol>
      </Card>

      <div className="mt-6 flex gap-4">
        <Button onClick={() => router.push('/')}>
          Ana Sayfaya Git
        </Button>
        <Button variant="secondary" onClick={() => router.push('/login')}>
          Giriş Sayfası
        </Button>
      </div>
    </div>
  );
}



