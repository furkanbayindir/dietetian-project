'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function LoginForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      console.log('Giriş denemesi:', formData.email); // Debug
      
      const result = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false,
        callbackUrl: '/',
      });

      console.log('Giriş sonucu:', result); // Debug

      if (result?.error) {
        console.error('Giriş hatası:', result.error);
        setError('Email veya şifre hatalı');
      } else if (result?.ok) {
        console.log('Giriş başarılı! Yönlendiriliyor...');
        // Başarılı giriş
        router.push('/');
        router.refresh();
      } else {
        setError('Bilinmeyen bir hata oluştu.');
      }
    } catch (error: any) {
      console.error('Catch error:', error);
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
        placeholder="Şifrenizi girin"
      />

      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
      </Button>
    </form>
  );
}

