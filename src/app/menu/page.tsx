'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface Meal {
  name: string;
  calories: number;
  portion: string;
  allergens: string[];
  rating?: number;
}

interface Menu {
  _id: string;
  weekStartDate: string;
  dietitianName: string;
  meals: {
    [key: string]: {
      lunch?: Meal[];
      dinner?: Meal[];
    };
  };
}

const daysOfWeek = [
  { key: 'monday', label: 'Pazartesi' },
  { key: 'tuesday', label: 'Salı' },
  { key: 'wednesday', label: 'Çarşamba' },
  { key: 'thursday', label: 'Perşembe' },
  { key: 'friday', label: 'Cuma' },
  { key: 'saturday', label: 'Cumartesi' },
  { key: 'sunday', label: 'Pazar' },
];

export default function MenuPage() {
  const { data: session } = useSession();
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMenus();
  }, []);

  const fetchMenus = async () => {
    try {
      const response = await fetch('/api/menu');
      const data = await response.json();
      setMenus(data.menus || []);
    } catch (error) {
      console.error('Fetch menus error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMenu = async (menuId: string, weekStartDate: string) => {
    if (!confirm(`${new Date(weekStartDate).toLocaleDateString('tr-TR')} haftasına ait menüyü silmek istediğinize emin misiniz?`)) {
      return;
    }

    try {
      const response = await fetch(`/api/menu/${menuId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        alert('Menü başarıyla silindi');
        fetchMenus(); // Listeyi yenile
      } else {
        alert(data.error || 'Menü silinemedi');
      }
    } catch (error) {
      console.error('Delete menu error:', error);
      alert('Menü silinirken bir hata oluştu');
    }
  };

  const MealCard = ({ meal }: { meal: Meal }) => {
    return (
      <div className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start mb-2">
          <h4 className="font-semibold text-gray-900">{meal.name}</h4>
          {meal.rating && meal.rating > 0 && (
            <span className="text-yellow-500">
              {'⭐'.repeat(meal.rating)}
            </span>
          )}
        </div>
        <div className="text-sm text-gray-600 space-y-1">
          <p>🔥 {meal.calories} kcal</p>
          <p>📏 Porsiyon: {meal.portion}</p>
          {meal.allergens && meal.allergens.length > 0 && (
            <p className="text-red-600 text-xs">
              ⚠️ Alerjenler: {meal.allergens.join(', ')}
            </p>
          )}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center">
          <p className="text-gray-600">Menüler yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900">
          Haftalık Menüler
        </h1>
        {session?.user?.role === 'dietitian' && (
          <Link href="/dietitian/menu/create">
            <Button>
              ➕ Yeni Menü Oluştur
            </Button>
          </Link>
        )}
      </div>

      {menus.length === 0 ? (
        <Card>
          {session?.user?.role === 'dietitian' ? (
            <div className="text-center py-8">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Henüz Menü Yok
              </h3>
              <p className="text-gray-600 mb-6">
                İlk haftalık menüyü siz oluşturun!
              </p>
              <Link href="/dietitian/menu/create">
                <Button size="lg">
                  🍽️ İlk Menüyü Oluştur
                </Button>
              </Link>
            </div>
          ) : (
            <p className="text-center text-gray-600 py-4">
              Henüz menü bulunmamaktadır. Diyetisyenlerimiz yakında menüleri
              ekleyecektir.
            </p>
          )}
        </Card>
      ) : (
        <div className="space-y-12">
          {menus.map((menu) => (
            <Card key={menu._id}>
              <div className="mb-6 flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {new Date(menu.weekStartDate).toLocaleDateString('tr-TR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}{' '}
                    Haftası
                  </h2>
                  <p className="text-gray-600">
                    Diyetisyen: {menu.dietitianName || 'Bilinmiyor'}
                  </p>
                </div>
                {session?.user?.role === 'dietitian' && (
                  <div className="flex gap-2">
                    <Link href={`/dietitian/menu/edit/${menu._id}`}>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                        ✏️ Düzenle
                      </button>
                    </Link>
                    <button
                      onClick={() => handleDeleteMenu(menu._id, menu.weekStartDate)}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
                    >
                      🗑️ Sil
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-8">
                {daysOfWeek.map((day) => {
                  const dayMeals = menu.meals[day.key];
                  if (!dayMeals) return null;

                  const lunchMeals = dayMeals.lunch || [];
                  const dinnerMeals = dayMeals.dinner || [];
                  const hasMeals = lunchMeals.length > 0 || dinnerMeals.length > 0;

                  if (!hasMeals) return null;

                  return (
                    <div key={day.key} className="border-t pt-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        {day.label}
                      </h3>
                      
                      <div className="space-y-6">
                        {/* Öğle Yemekleri */}
                        {lunchMeals.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold text-blue-600 mb-3 uppercase tracking-wide">
                              🍽️ Öğle Yemekleri ({lunchMeals.length})
                            </h4>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                              {lunchMeals.map((meal, idx) => (
                                <MealCard key={`lunch-${idx}`} meal={meal} />
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Akşam Yemekleri */}
                        {dinnerMeals.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold text-purple-600 mb-3 uppercase tracking-wide">
                              🌙 Akşam Yemekleri ({dinnerMeals.length})
                            </h4>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                              {dinnerMeals.map((meal, idx) => (
                                <MealCard key={`dinner-${idx}`} meal={meal} />
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

