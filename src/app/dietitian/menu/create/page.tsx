'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import MenuForm from '@/components/dietitian/MenuForm';

export default function CreateMenuPage() {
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
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Yeni Menü Oluştur
      </h1>
      <MenuForm />
    </div>
  );
}

