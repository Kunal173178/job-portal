'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

export default function JobFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');

  const currentType = searchParams.get('type') || '';

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (location) params.set('location', location);
    if (currentType) params.set('type', currentType);
    router.push(`/jobs?${params.toString()}`);
  };

  const handleTypeFilter = (type: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (type === currentType) {
      params.delete('type');
    } else {
      params.set('type', type);
    }
    router.push(`/jobs?${params.toString()}`);
  };

  return (
    <div id="job-filters">
      {/* Search Bar */}
      <form onSubmit={handleSearch} className="glass rounded-xl p-2 flex flex-col sm:flex-row gap-2 mb-6">
        <div className="flex-1 relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted">🔍</span>
          <input
            id="jobs-search-input"
            type="text"
            placeholder="Search jobs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input pl-10 !bg-surface-light/50 !border-transparent focus:!border-primary"
          />
        </div>
        <div className="flex-1 relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted">📍</span>
          <input
            id="jobs-location-input"
            type="text"
            placeholder="Location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="input pl-10 !bg-surface-light/50 !border-transparent focus:!border-primary"
          />
        </div>
        <button type="submit" className="btn-primary px-8 rounded-xl">
          <span>Search</span>
        </button>
      </form>

      {/* Type Filters */}
      <div className="flex flex-wrap gap-2">
        {['Full-time', 'Remote', 'Contract', 'Part-time'].map((type) => (
          <button
            key={type}
            onClick={() => handleTypeFilter(type.toLowerCase())}
            className={`tag cursor-pointer transition-all duration-200 ${
              currentType === type.toLowerCase()
                ? '!border-primary !text-primary-light !bg-primary/10'
                : ''
            }`}
          >
            {type}
          </button>
        ))}
      </div>
    </div>
  );
}
