import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { companies } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Top Companies Hiring — HireFlow',
  description: 'Discover top companies hiring on HireFlow. Browse company profiles, ratings, and open positions.',
};

export default function CompaniesPage() {
  return (
    <>
      <Navbar />
      <div className="mesh-gradient" />
      <main className="relative z-10 pt-28 pb-20">
        <div className="container">
          <div className="text-center mb-14">
            <h1 className="text-3xl md:text-5xl font-bold mb-4">
              Top <span className="gradient-text">Companies</span> Hiring
            </h1>
            <p className="text-muted max-w-xl mx-auto">
              Explore innovative companies and find the perfect team to join.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((company, i) => (
              <div
                key={company.name}
                className="card group animate-fade-in-up"
                style={{ opacity: 0, animationDelay: `${i * 0.08}s` }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-surface-lighter border border-border flex items-center justify-center text-3xl group-hover:border-primary/50 transition-all">
                    {company.logo}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary-light transition-colors">
                      {company.name}
                    </h3>
                    <p className="text-sm text-muted">{company.industry}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-muted mb-4">
                  <span className="flex items-center gap-1">⭐ {company.rating} rating</span>
                  <span className="badge badge-primary">{company.jobs} open roles</span>
                </div>
                <Link
                  href={`/jobs?q=${encodeURIComponent(company.name)}`}
                  className="btn-ghost w-full justify-center text-sm !text-primary-light"
                >
                  View Open Positions →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
