'use client';

import { useState } from 'react';

export default function LoginForm() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="login-email" className="block text-sm font-medium mb-2 text-muted">Email</label>
        <input id="login-email" type="email" required className="input" placeholder="you@example.com" />
      </div>
      <div>
        <label htmlFor="login-password" className="block text-sm font-medium mb-2 text-muted">Password</label>
        <input id="login-password" type="password" required className="input" placeholder="••••••••" />
      </div>
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-muted cursor-pointer">
          <input type="checkbox" className="accent-primary w-4 h-4" />
          Remember me
        </label>
        <a href="#" className="text-primary-light hover:underline">Forgot password?</a>
      </div>
      <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
        <span>{loading ? 'Signing in...' : 'Sign In'}</span>
      </button>

      <div className="relative my-4">
        <div className="divider !my-0" />
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-surface px-3 text-xs text-muted">or</span>
      </div>

      <button type="button" className="btn-secondary w-full justify-center">
        Continue with Google
      </button>
    </form>
  );
}
