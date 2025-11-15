'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function RegisterForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Validasyon
      if (!formData.name || !formData.email || !formData.password) {
        setError('Lütfen tüm alanları doldurun');
        setLoading(false);
        return;
      }

      if (formData.password.length < 6) {
        setError('Şifre en az 6 karakter olmalıdır');
        setLoading(false);
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError('Şifreler eşleşmiyor');
        setLoading(false);
        return;
      }

      // Kayıt API'sine istek at (rol otomatik olarak 'user' olacak)
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: 'user', // Her zaman kullanıcı rolü
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Kayıt başarısız');
        setLoading(false);
        return;
      }

      // Kayıt başarılı
      setSuccess('Hesap oluşturuldu! Giriş yapılıyor...');

      // Otomatik giriş yap
      const signInResult = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (signInResult?.ok) {
        setTimeout(() => {
          router.push('/');
          router.refresh();
        }, 1000);
      } else {
        setSuccess('Hesap oluşturuldu! Giriş sayfasına yönlendiriliyorsunuz...');
        setTimeout(() => {
          router.push('/login');
        }, 2000);
      }
    } catch (error: any) {
      console.error('Kayıt hatası:', error);
      setError(`Hata: ${error?.message || 'Bilinmeyen hata'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          {success}
        </div>
      )}

      <Input
        label="Ad Soyad"
        type="text"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
        placeholder="Adınız ve soyadınız"
      />

      <Input
        label="Email"
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        required
        placeholder="ornek@email.com"
      />

      <Input
        label="Şifre"
        type="password"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        required
        placeholder="En az 6 karakter"
      />

      <Input
        label="Şifre Tekrar"
        type="password"
        value={formData.confirmPassword}
        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
        required
        placeholder="Şifrenizi tekrar girin"
      />

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start">
          <span className="text-2xl mr-3">ℹ️</span>
          <div>
            <p className="font-medium text-blue-900 mb-1">Hesap Bilgisi</p>
            <p className="text-sm text-blue-800">
              Kayıt olduğunuzda otomatik olarak <strong>Kullanıcı</strong> hesabı oluşturulacaktır.
              Menüleri görüntüleyebilir, chatbot ile konuşabilir ve tarifleri inceleyebilirsiniz.
            </p>
          </div>
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={loading || !!success}>
        {loading ? 'Kayıt yapılıyor...' : success ? '✓ Başarılı!' : 'Kayıt Ol'}
      </Button>
    </form>
  );
}

