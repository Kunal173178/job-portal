'use client';

import { useState } from 'react';

export default function RegisterForm() {
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState('seeker');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Role Selection */}
      <div>
        <label className="block text-sm font-medium mb-3 text-muted">I want to</label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRole('seeker')}
            className={`p-4 rounded-xl border text-center text-sm font-medium transition-all cursor-pointer ${
              role === 'seeker'
                ? 'border-primary bg-primary/10 text-primary-light'
                : 'border-border bg-surface-light text-muted hover:border-border-light'
            }`}
          >
            🔍 Find a Job
          </button>
          <button
            type="button"
            onClick={() => setRole('recruiter')}
            className={`p-4 rounded-xl border text-center text-sm font-medium transition-all cursor-pointer ${
              role === 'recruiter'
                ? 'border-primary bg-primary/10 text-primary-light'
                : 'border-border bg-surface-light text-muted hover:border-border-light'
            }`}
          >
            📢 Hire Talent
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="reg-first" className="block text-sm font-medium mb-2 text-muted">First Name</label>
          <input id="reg-first" type="text" required className="input" placeholder="John" />
        </div>
        <div>
          <label htmlFor="reg-last" className="block text-sm font-medium mb-2 text-muted">Last Name</label>
          <input id="reg-last" type="text" required className="input" placeholder="Doe" />
        </div>
      </div>

      <div>
        <label htmlFor="reg-email" className="block text-sm font-medium mb-2 text-muted">Email</label>
        <input id="reg-email" type="email" required className="input" placeholder="you@example.com" />
      </div>

      <div>
        <label htmlFor="reg-password" className="block text-sm font-medium mb-2 text-muted">Password</label>
        <input id="reg-password" type="password" required className="input" placeholder="Min 8 characters" />
      </div>

      <label className="flex items-start gap-2 text-xs text-muted cursor-pointer">
        <input type="checkbox" required className="accent-primary w-4 h-4 mt-0.5" />
        I agree to the Terms of Service and Privacy Policy
      </label>

      <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
        <span>{loading ? 'Creating account...' : 'Create Account'}</span>
      </button>

      <div className="relative my-4">
        <div className="divider !my-0" />
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-surface px-3 text-xs text-muted">or</span>
      </div>

      <button type="button" className="btn-secondary w-full justify-center">
        Sign up with Google
      </button>
    </form>
  );
}
