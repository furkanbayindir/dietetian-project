'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Card from '../ui/Card';

interface MealData {
  name: string;
  description: string;
  calories: number;
  portion: string;
  ingredients: string;
  allergens: string;
  rating: number;
}

const emptyMeal: MealData = {
  name: '',
  description: '',
  calories: 0,
  portion: '',
  ingredients: '',
  allergens: '',
  rating: 0,
};

interface MenuFormProps {
  initialData?: any;
  menuId?: string;
  isEditMode?: boolean;
}

export default function MenuForm({ initialData, menuId, isEditMode = false }: MenuFormProps) {
  const router = useRouter();
  const [weekStartDate, setWeekStartDate] = useState(initialData?.weekStartDate || '');
  const [selectedDay, setSelectedDay] = useState('monday');
  const [selectedMealType, setSelectedMealType] = useState<'lunch' | 'dinner'>('lunch');
  const [mealData, setMealData] = useState<MealData>(emptyMeal);
  const [loading, setLoading] = useState(false);
  const [editingMeal, setEditingMeal] = useState<{ day: string; type: string; index: number } | null>(null);
  const [meals, setMeals] = useState<any>(
    initialData?.meals || {
      monday: { lunch: [], dinner: [] },
      tuesday: { lunch: [], dinner: [] },
      wednesday: { lunch: [], dinner: [] },
      thursday: { lunch: [], dinner: [] },
      friday: { lunch: [], dinner: [] },
      saturday: { lunch: [], dinner: [] },
      sunday: { lunch: [], dinner: [] },
    }
  );

  const daysOfWeek = [
    { key: 'monday', label: 'Pazartesi' },
    { key: 'tuesday', label: 'Salı' },
    { key: 'wednesday', label: 'Çarşamba' },
    { key: 'thursday', label: 'Perşembe' },
    { key: 'friday', label: 'Cuma' },
    { key: 'saturday', label: 'Cumartesi' },
    { key: 'sunday', label: 'Pazar' },
  ];

  const addMealToDay = () => {
    const meal = {
      ...mealData,
      ingredients: mealData.ingredients.split(',').map((i) => i.trim()),
      allergens: mealData.allergens.split(',').map((a) => a.trim()).filter(Boolean),
      day: selectedDay,
      mealType: selectedMealType,
    };

    if (editingMeal) {
      // Düzenleme modu - mevcut yemeği güncelle
      const updatedMeals = [...meals[editingMeal.day][editingMeal.type]];
      updatedMeals[editingMeal.index] = meal;
      
      setMeals({
        ...meals,
        [editingMeal.day]: {
          ...meals[editingMeal.day],
          [editingMeal.type]: updatedMeals,
        },
      });
      
      setEditingMeal(null);
      alert('Yemek güncellendi!');
    } else {
      // Yeni yemek ekleme
      setMeals({
        ...meals,
        [selectedDay]: {
          ...meals[selectedDay],
          [selectedMealType]: [...meals[selectedDay][selectedMealType], meal],
        },
      });
      alert('Yemek eklendi!');
    }

    setMealData(emptyMeal);
  };

  const editMeal = (day: string, type: string, index: number) => {
    const meal = meals[day][type][index];
    setMealData({
      name: meal.name,
      description: meal.description || '',
      calories: meal.calories,
      portion: meal.portion || '',
      ingredients: Array.isArray(meal.ingredients) ? meal.ingredients.join(', ') : '',
      allergens: Array.isArray(meal.allergens) ? meal.allergens.join(', ') : '',
      rating: meal.rating || 0,
    });
    setSelectedDay(day);
    setSelectedMealType(type as 'lunch' | 'dinner');
    setEditingMeal({ day, type, index });
    
    // Sayfayı yukarı kaydır
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteMeal = (day: string, type: string, index: number) => {
    if (!confirm('Bu yemeği silmek istediğinize emin misiniz?')) {
      return;
    }

    const updatedMeals = [...meals[day][type]];
    updatedMeals.splice(index, 1);
    
    setMeals({
      ...meals,
      [day]: {
        ...meals[day],
        [type]: updatedMeals,
      },
    });
    
    alert('Yemek silindi!');
  };

  const cancelEdit = () => {
    setEditingMeal(null);
    setMealData(emptyMeal);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = isEditMode ? `/api/menu/${menuId}` : '/api/menu';
      const method = isEditMode ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          weekStartDate,
          meals,
        }),
      });

      if (response.ok) {
        alert(isEditMode ? 'Menü başarıyla güncellendi!' : 'Menü başarıyla oluşturuldu!');
        router.push('/menu');
      } else {
        const data = await response.json();
        alert(data.error || (isEditMode ? 'Menü güncellenemedi' : 'Menü oluşturulamadı'));
      }
    } catch (error) {
      alert('Bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card title={isEditMode ? "Haftalık Menü Düzenle" : "Haftalık Menü Oluştur"}>
        <div className="mb-6">
          <Input
            label="Hafta Başlangıç Tarihi"
            type="date"
            value={weekStartDate}
            onChange={(e) => setWeekStartDate(e.target.value)}
            required
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-900">
              Gün Seçin
            </label>
            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5"
            >
              {daysOfWeek.map((day) => (
                <option key={day.key} value={day.key}>
                  {day.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-900">
              Öğün Tipi
            </label>
            <select
              value={selectedMealType}
              onChange={(e) => setSelectedMealType(e.target.value as any)}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5"
            >
              <option value="lunch">Öğle Yemeği</option>
              <option value="dinner">Akşam Yemeği</option>
            </select>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <Input
            label="Yemek Adı"
            value={mealData.name}
            onChange={(e) => setMealData({ ...mealData, name: e.target.value })}
            required
          />

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-900">
              Açıklama
            </label>
            <textarea
              value={mealData.description}
              onChange={(e) =>
                setMealData({ ...mealData, description: e.target.value })
              }
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5"
              rows={3}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Input
              label="Kalori"
              type="number"
              value={mealData.calories || ''}
              onChange={(e) =>
                setMealData({ ...mealData, calories: Number(e.target.value) })
              }
              required
            />
            <Input
              label="Porsiyon Miktarı"
              type="text"
              value={mealData.portion}
              onChange={(e) =>
                setMealData({ ...mealData, portion: e.target.value })
              }
              placeholder="örn: 1 kase, 200g, 1 porsiyon"
              required
            />
          </div>

          <Input
            label="Malzemeler (virgülle ayırın)"
            value={mealData.ingredients}
            onChange={(e) =>
              setMealData({ ...mealData, ingredients: e.target.value })
            }
            placeholder="yumurta, ekmek, domates, peynir"
          />

          <Input
            label="Alerjenler (virgülle ayırın)"
            value={mealData.allergens}
            onChange={(e) =>
              setMealData({ ...mealData, allergens: e.target.value })
            }
            placeholder="gluten, süt, yumurta"
          />

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-900">
              Puanlama (1-5)
            </label>
            <select
              value={mealData.rating}
              onChange={(e) =>
                setMealData({ ...mealData, rating: Number(e.target.value) })
              }
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5"
            >
              <option value="0">Puan Yok</option>
              <option value="1">⭐</option>
              <option value="2">⭐⭐</option>
              <option value="3">⭐⭐⭐</option>
              <option value="4">⭐⭐⭐⭐</option>
              <option value="5">⭐⭐⭐⭐⭐</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2">
          <Button onClick={addMealToDay} variant="secondary" className="flex-1">
            {editingMeal ? '✅ Yemeği Güncelle' : '➕ Bu Yemeği Ekle'}
          </Button>
          {editingMeal && (
            <Button onClick={cancelEdit} variant="secondary" className="px-6">
              ❌ İptal
            </Button>
          )}
        </div>

        {editingMeal && (
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-2 rounded-lg text-sm">
            <strong>Düzenleme Modu:</strong> {daysOfWeek.find(d => d.key === editingMeal.day)?.label} - {editingMeal.type === 'lunch' ? 'Öğle' : 'Akşam'} yemeğini düzenliyorsunuz
          </div>
        )}

        <div className="border-t pt-4">
          <h3 className="font-semibold mb-3 text-lg">Eklenen Yemekler:</h3>
          <div className="space-y-4">
            {daysOfWeek.map((day) => {
              const dayMeals = meals[day.key];
              const lunchMeals = dayMeals.lunch || [];
              const dinnerMeals = dayMeals.dinner || [];
              const totalCount = lunchMeals.length + dinnerMeals.length;
              
              if (totalCount === 0) return null;
              
              return (
                <div key={day.key} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="font-semibold text-gray-900 mb-3 flex items-center justify-between">
                    <span>{day.label}</span>
                    <span className="text-sm text-gray-500">{totalCount} yemek</span>
                  </div>
                  
                  {/* Öğle Yemekleri */}
                  {lunchMeals.length > 0 && (
                    <div className="mb-3">
                      <h4 className="text-sm font-semibold text-blue-600 mb-2">🍽️ Öğle ({lunchMeals.length})</h4>
                      <div className="space-y-2">
                        {lunchMeals.map((meal: any, idx: number) => (
                          <div key={idx} className="bg-white p-3 rounded border border-gray-200 flex justify-between items-start">
                            <div className="flex-1">
                              <div className="font-medium text-gray-900">{meal.name}</div>
                              <div className="text-xs text-gray-500 mt-1">
                                {meal.calories} kcal • {meal.portion}
                              </div>
                            </div>
                            <div className="flex gap-1 ml-2">
                              <button
                                onClick={() => editMeal(day.key, 'lunch', idx)}
                                className="px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
                                title="Düzenle"
                              >
                                ✏️
                              </button>
                              <button
                                onClick={() => deleteMeal(day.key, 'lunch', idx)}
                                className="px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600"
                                title="Sil"
                              >
                                🗑️
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Akşam Yemekleri */}
                  {dinnerMeals.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-purple-600 mb-2">🌙 Akşam ({dinnerMeals.length})</h4>
                      <div className="space-y-2">
                        {dinnerMeals.map((meal: any, idx: number) => (
                          <div key={idx} className="bg-white p-3 rounded border border-gray-200 flex justify-between items-start">
                            <div className="flex-1">
                              <div className="font-medium text-gray-900">{meal.name}</div>
                              <div className="text-xs text-gray-500 mt-1">
                                {meal.calories} kcal • {meal.portion}
                              </div>
                            </div>
                            <div className="flex gap-1 ml-2">
                              <button
                                onClick={() => editMeal(day.key, 'dinner', idx)}
                                className="px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
                                title="Düzenle"
                              >
                                ✏️
                              </button>
                              <button
                                onClick={() => deleteMeal(day.key, 'dinner', idx)}
                                className="px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600"
                                title="Sil"
                              >
                                🗑️
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            {Object.values(meals).every((day: any) => 
              (day.lunch?.length || 0) === 0 && (day.dinner?.length || 0) === 0
            ) && (
              <p className="text-gray-400 italic text-center py-4">Henüz yemek eklenmedi</p>
            )}
          </div>
        </div>
      </Card>

      <Button onClick={handleSubmit} disabled={loading || !weekStartDate} className="w-full" size="lg">
        {loading 
          ? (isEditMode ? 'Menü Güncelleniyor...' : 'Menü Kaydediliyor...') 
          : (isEditMode ? 'Menüyü Güncelle' : 'Menüyü Kaydet')
        }
      </Button>
    </div>
  );
}

