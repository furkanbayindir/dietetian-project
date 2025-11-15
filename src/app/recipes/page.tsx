'use client';

import { useEffect, useState } from 'react';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';

interface Recipe {
  _id: string;
  title: string;
  description: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  tags: string[];
  allergens: string[];
  authorId: {
    name: string;
  };
}

export default function RecipesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const response = await fetch('/api/recipe');
      const data = await response.json();
      setRecipes(data.recipes || []);
    } catch (error) {
      console.error('Fetch recipes error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch(`/api/recipe?search=${search}`);
      const data = await response.json();
      setRecipes(data.recipes || []);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center">
          <p className="text-gray-600">Tarifler yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
        Sağlıklı Tarifler
      </h1>

      {/* Geçici Bilgilendirme */}
      <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-yellow-800 text-center">
          ℹ️ Veritabanı henüz bağlanmadı. Tarifler görüntülenemez. 
          Veritabanı bağlantısı kurulduktan sonra tarifler burada görünecektir.
        </p>
      </div>

      <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
        <div className="flex gap-2">
          <Input
            placeholder="Tarif ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-2.5 rounded-lg hover:bg-green-700"
          >
            Ara
          </button>
        </div>
      </form>

      {recipes.length === 0 ? (
        <Card>
          <p className="text-center text-gray-600">
            Henüz tarif bulunmamaktadır.
          </p>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe) => (
            <Card key={recipe._id}>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {recipe.title}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {recipe.description}
              </p>
              
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <p>⏱️ Hazırlık: {recipe.prepTime} dk | Pişirme: {recipe.cookTime} dk</p>
                <p>👥 {recipe.servings} kişilik</p>
                <p>🔥 {recipe.calories} kcal</p>
                <p>
                  Protein: {recipe.protein}g | Karb: {recipe.carbs}g | Yağ:{' '}
                  {recipe.fat}g
                </p>
              </div>

              {recipe.tags && recipe.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {recipe.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {recipe.allergens && recipe.allergens.length > 0 && (
                <p className="text-xs text-red-600">
                  ⚠️ Alerjenler: {recipe.allergens.join(', ')}
                </p>
              )}

              <p className="text-xs text-gray-500 mt-3">
                Yazar: {recipe.authorId?.name || 'Bilinmiyor'}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

