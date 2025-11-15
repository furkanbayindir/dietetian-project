'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import Button from './ui/Button';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-green-600">
                🥗 Besin Bilgini
              </span>
            </Link>
            <div className="hidden md:flex ml-10 space-x-8">
              <Link
                href="/"
                className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium"
              >
                Ana Sayfa
              </Link>
              <Link
                href="/menu"
                className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium"
              >
                Menüler
              </Link>
              <Link
                href="/recipes"
                className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium"
              >
                Tarifler
              </Link>
              <Link
                href="/articles"
                className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium"
              >
                Makaleler
              </Link>
              {session?.user.role === 'dietitian' && (
                <Link
                  href="/dietitian"
                  className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium"
                >
                  Diyetisyen Paneli
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {session ? (
              <>
                <span className="text-gray-700 text-sm">
                  Merhaba, {session.user.name}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => signOut()}
                >
                  Çıkış Yap
                </Button>
              </>
            ) : (
              <>
                <Link href="/register">
                  <Button size="sm">
                    Kayıt Ol
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="secondary" size="sm">
                    Giriş Yap
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

