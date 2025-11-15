'use client';

import { useEffect, useState } from 'react';
import Card from '@/components/ui/Card';

interface Article {
  _id: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  imageUrl?: string;
  authorId: {
    name: string;
  };
  createdAt: string;
}

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await fetch('/api/article');
      const data = await response.json();
      setArticles(data.articles || []);
    } catch (error) {
      console.error('Fetch articles error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center">
          <p className="text-gray-600">Makaleler yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
        Beslenme ve Sağlık Makaleleri
      </h1>

      {/* Geçici Bilgilendirme */}
      <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-yellow-800 text-center">
          ℹ️ Veritabanı henüz bağlanmadı. Makaleler görüntülenemez. 
          Veritabanı bağlantısı kurulduktan sonra makaleler burada görünecektir.
        </p>
      </div>

      {articles.length === 0 ? (
        <Card>
          <p className="text-center text-gray-600">
            Henüz makale bulunmamaktadır.
          </p>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Card key={article._id}>
              <div className="mb-3">
                <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                  {article.category}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {article.title}
              </h3>

              <p className="text-gray-600 text-sm mb-4">{article.excerpt}</p>

              {article.tags && article.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {article.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="text-xs text-gray-500 mt-3 flex justify-between items-center">
                <span>Yazar: {article.authorId?.name || 'Bilinmiyor'}</span>
                <span>
                  {new Date(article.createdAt).toLocaleDateString('tr-TR')}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

