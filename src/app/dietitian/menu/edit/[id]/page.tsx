'use client';

import { useSession } from 'next-auth/react';
import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import MenuForm from '@/components/dietitian/MenuForm';

export default function EditMenuPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const params = useParams();
  const menuId = params.id as string;
  const [menuData, setMenuData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (session?.user.role !== 'dietitian') {
      router.push('/');
    }
  }, [session, status, router]);

  useEffect(() => {
    if (menuId && session?.user.role === 'dietitian') {
      fetchMenu();
    }
  }, [menuId, session]);

  const fetchMenu = async () => {
    try {
      const response = await fetch(`/api/menu/${menuId}`);
      const data = await response.json();

      if (response.ok) {
        setMenuData(data.menu);
      } else {
        setError(data.error || 'Menü yüklenemedi');
      }
    } catch (err) {
      setError('Menü yüklenirken hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Menü yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      </div>
    );
  }

  if (session?.user.role !== 'dietitian' || !menuData) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">
        Menü Düzenle
      </h1>
      <p className="text-gray-600 mb-8">
        {new Date(menuData.weekStartDate).toLocaleDateString('tr-TR', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })}{' '}
        Haftası
      </p>
      <MenuForm initialData={menuData} menuId={menuId} isEditMode={true} />
    </div>
  );
}

