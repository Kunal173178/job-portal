import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { jobs } from '@/lib/data';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ApplyButton from './ApplyButton';

export async function generateStaticParams() {
  return jobs.map((job) => ({ id: job.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const job = jobs.find((j) => j.id === id);
  if (!job) return { title: 'Job Not Found — HireFlow' };
  return {
    title: `${job.title} at ${job.company} — HireFlow`,
    description: job.description,
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = jobs.find((j) => j.id === id);
  if (!job) notFound();

  const typeBadge =
    job.type === 'Full-time' ? 'badge-primary'
    : job.type === 'Remote' ? 'badge-secondary'
    : job.type === 'Contract' ? 'badge-accent'
    : 'badge-warning';

  return (
    <>
      <Navbar />
      <div className="mesh-gradient" />
      <main className="relative z-10 pt-28 pb-20">
        <div className="container max-w-4xl">
          <div className="flex items-center gap-2 text-sm text-muted mb-8">
            <Link href="/" className="hover:text-primary-light transition-colors no-underline text-muted">Home</Link>
            <span>/</span>
            <Link href="/jobs" className="hover:text-primary-light transition-colors no-underline text-muted">Jobs</Link>
            <span>/</span>
            <span className="text-foreground">{job.title}</span>
          </div>

          <div className="card-flat p-8 mb-8 animate-fade-in-up" style={{ opacity: 0 }}>
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-surface-lighter border border-border flex items-center justify-center text-3xl shrink-0">
                {job.companyLogo}
              </div>
              <div className="flex-1">
                <h1 className="text-2xl md:text-3xl font-bold mb-2">{job.title}</h1>
                <p className="text-lg text-muted mb-4">{job.company}</p>
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
                  <span>📍 {job.location}</span>
                  <span>💰 {job.salary}</span>
                  <span className={`badge ${typeBadge}`}>{job.type}</span>
                  <span>🕐 {job.posted}</span>
                </div>
              </div>
              <ApplyButton />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="card-flat p-8 animate-fade-in-up stagger-1" style={{ opacity: 0 }}>
                <h2 className="text-xl font-semibold mb-4">📋 Job Description</h2>
                <p className="text-muted leading-relaxed">{job.description}</p>
              </div>
              <div className="card-flat p-8 animate-fade-in-up stagger-2" style={{ opacity: 0 }}>
                <h2 className="text-xl font-semibold mb-4">✅ Requirements</h2>
                <ul className="space-y-3">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted">
                      <span className="w-6 h-6 rounded-full bg-primary/15 text-primary-light flex items-center justify-center text-xs shrink-0 mt-0.5">✓</span>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card-flat p-8 animate-fade-in-up stagger-3" style={{ opacity: 0 }}>
                <h2 className="text-xl font-semibold mb-4">🎁 Benefits & Perks</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {job.benefits.map((b, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-surface-light/50 border border-border/50 text-sm text-muted">
                      <span className="text-secondary">●</span>{b}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="card-flat p-6 animate-fade-in-up stagger-2" style={{ opacity: 0 }}>
                <h3 className="text-lg font-semibold mb-4">About {job.company}</h3>
                <p className="text-sm text-muted leading-relaxed mb-4">{job.companyDescription}</p>
                <Link href="/companies" className="text-sm text-primary-light hover:underline">View company profile →</Link>
              </div>
              <div className="card-flat p-6 animate-fade-in-up stagger-3" style={{ opacity: 0 }}>
                <h3 className="text-lg font-semibold mb-4">Skills Required</h3>
                <div className="flex flex-wrap gap-2">
                  {job.tags.map((tag) => (<span key={tag} className="tag">{tag}</span>))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
