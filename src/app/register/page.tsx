import Link from 'next/link';
import RegisterForm from '@/components/auth/RegisterForm';
import Card from '@/components/ui/Card';

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Kayıt Ol</h1>
          <p className="mt-2 text-gray-600">
            Ücretsiz kullanıcı hesabı oluşturun ve sağlıklı yaşama adım atın
          </p>
        </div>

        <Card>
          <RegisterForm />
          <div className="mt-4 text-center text-sm text-gray-600">
            Zaten hesabınız var mı?{' '}
            <Link href="/login" className="text-green-600 hover:text-green-700 font-medium">
              Giriş Yap
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}

