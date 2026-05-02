'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function HeroSearch() {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (location) params.set('location', location);
    router.push(`/jobs?${params.toString()}`);
  };

  return (
    <form
      id="hero-search-form"
      onSubmit={handleSearch}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="glass rounded-2xl p-2 flex flex-col sm:flex-row gap-2">
        <div className="flex-1 relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted text-lg">🔍</span>
          <input
            id="hero-search-input"
            type="text"
            placeholder="Job title, skill, or company..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input pl-11 !bg-surface-light/50 !border-transparent focus:!border-primary"
          />
        </div>
        <div className="flex-1 relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted text-lg">📍</span>
          <input
            id="hero-location-input"
            type="text"
            placeholder="City, state, or remote..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="input pl-11 !bg-surface-light/50 !border-transparent focus:!border-primary"
          />
        </div>
        <button type="submit" className="btn-primary px-8 rounded-xl whitespace-nowrap">
          <span>Search Jobs</span>
        </button>
      </div>
    </form>
  );
}
