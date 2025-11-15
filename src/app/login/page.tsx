import Link from 'next/link';
import LoginForm from '@/components/auth/LoginForm';
import Card from '@/components/ui/Card';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Giriş Yap</h1>
          <p className="mt-2 text-gray-600">
            Hesabınıza giriş yapın ve özelleştirilmiş deneyimin tadını çıkarın
          </p>
        </div>

        <Card>
          <LoginForm />
        </Card>
      </div>
    </div>
  );
}

