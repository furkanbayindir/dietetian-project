import NextAuth from 'next-auth';
import { authOptions } from '@/lib/auth';

// NextAuth handler
const handler = NextAuth(authOptions);

// Export as named exports for App Router
export const GET = handler;
export const POST = handler;

