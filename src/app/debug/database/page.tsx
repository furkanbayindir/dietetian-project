'use client';

import { useEffect, useState } from 'react';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface DatabaseData {
  counts: {
    users: number;
    menus: number;
    recipes: number;
    articles: number;
  };
  data: {
    users: any[];
    menus: any[];
    recipes: any[];
    articles: any[];
  };
}

export default function DatabaseDebugPage() {
  const [data, setData] = useState<DatabaseData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'users' | 'menus' | 'recipes' | 'articles'>('users');

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/debug/collections');
      const result = await response.json();
      
      if (result.success) {
        setData(result);
      } else {
        setError(result.error || 'Veri yüklenemedi');
      }
    } catch (err) {
      setError('Bağlantı hatası');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Veriler yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <div className="text-center text-red-600">
            <p className="text-xl font-bold mb-2">❌ Hata</p>
            <p>{error}</p>
          </div>
        </Card>
      </div>
    );
  }

  if (!data) return null;

  const tabs = [
    { id: 'users' as const, label: '👥 Kullanıcılar', count: data.counts.users },
    { id: 'menus' as const, label: '📋 Menüler', count: data.counts.menus },
    { id: 'recipes' as const, label: '📖 Tarifler', count: data.counts.recipes },
    { id: 'articles' as const, label: '📝 Makaleler', count: data.counts.articles },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              🗄️ Veritabanı İçeriği
            </h1>
            <p className="text-gray-600">MongoDB Collections (Development Mode)</p>
          </div>
          <Button onClick={fetchData}>🔄 Yenile</Button>
        </div>

        {/* Özet Kartları */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {tabs.map((tab) => (
            <Card key={tab.id} className="text-center">
              <p className="text-2xl mb-2">{tab.label.split(' ')[0]}</p>
              <p className="text-3xl font-bold text-blue-600">{tab.count}</p>
              <p className="text-sm text-gray-600 mt-1">
                {tab.label.split(' ')[1]}
              </p>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-4 border-b border-gray-200">
          <div className="flex space-x-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        {/* İçerik */}
        <Card>
          <div className="overflow-x-auto">
            <pre className="text-xs bg-gray-900 text-green-400 p-4 rounded overflow-auto max-h-[600px]">
              {JSON.stringify(data.data[activeTab], null, 2)}
            </pre>
          </div>
        </Card>

        {/* Uyarı */}
        <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <span className="text-2xl">⚠️</span>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                <strong>Güvenlik Uyarısı:</strong> Bu sayfa sadece development ortamında çalışır.
                Production'da otomatik olarak devre dışı kalır.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

