import Navbar from '@/components/Navbar';
import Link from 'next/link';
import LoginForm from './LoginForm';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign In — HireFlow',
  description: 'Sign in to your HireFlow account to manage applications and saved jobs.',
};

export default function LoginPage() {
  return (
    <>
      <Navbar />
      <div className="mesh-gradient" />
      <main className="relative z-10 pt-28 pb-20 flex items-center justify-center min-h-screen">
        <div className="container max-w-md">
          <div className="card-flat p-8 animate-fade-in-up" style={{ opacity: 0 }}>
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-2xl font-black mx-auto mb-4">
                H
              </div>
              <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
              <p className="text-sm text-muted">Sign in to your HireFlow account</p>
            </div>

            <LoginForm />

            <div className="divider !my-6" />

            <p className="text-center text-sm text-muted">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="text-primary-light hover:underline font-medium">
                Create one free
              </Link>
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
