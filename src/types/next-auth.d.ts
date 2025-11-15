import 'next-auth';

declare module 'next-auth' {
  interface User {
    role?: 'user' | 'dietitian';
    id: string;
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: 'user' | 'dietitian';
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role?: 'user' | 'dietitian';
    id?: string;
  }
}

