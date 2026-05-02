import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JobCard from '@/components/JobCard';
import JobFilters from './JobFilters';
import { jobs } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Browse Jobs — HireFlow',
  description: 'Explore thousands of job opportunities in tech, design, data, and more. Filter by role, location, salary, and job type.',
};

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const query = (typeof params.q === 'string' ? params.q : '').toLowerCase();
  const locationFilter = (typeof params.location === 'string' ? params.location : '').toLowerCase();
  const typeFilter = (typeof params.type === 'string' ? params.type : '').toLowerCase();

  const filteredJobs = jobs.filter((job) => {
    const matchesQuery =
      !query ||
      job.title.toLowerCase().includes(query) ||
      job.company.toLowerCase().includes(query) ||
      job.tags.some((t) => t.toLowerCase().includes(query));
    const matchesLocation =
      !locationFilter || job.location.toLowerCase().includes(locationFilter);
    const matchesType =
      !typeFilter || job.type.toLowerCase() === typeFilter;
    return matchesQuery && matchesLocation && matchesType;
  });

  return (
    <>
      <Navbar />
      <div className="mesh-gradient" />

      <main className="relative z-10 pt-28 pb-20">
        <div className="container">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              {query ? (
                <>Results for &ldquo;<span className="gradient-text">{params.q}</span>&rdquo;</>
              ) : (
                <>Browse <span className="gradient-text">All Jobs</span></>
              )}
            </h1>
            <p className="text-muted">
              {filteredJobs.length} {filteredJobs.length === 1 ? 'job' : 'jobs'} found
            </p>
          </div>

          {/* Filters */}
          <JobFilters />

          {/* Job Listings */}
          <div className="grid gap-4 mt-8">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job, i) => (
                <div
                  key={job.id}
                  className="animate-fade-in-up"
                  style={{ opacity: 0, animationDelay: `${i * 0.06}s` }}
                >
                  <JobCard {...job} />
                </div>
              ))
            ) : (
              <div className="card text-center py-20">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">No jobs found</h3>
                <p className="text-muted">Try adjusting your search or filters to find what you&apos;re looking for.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
