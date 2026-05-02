import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSearch from '@/components/HeroSearch';
import JobCard from '@/components/JobCard';
import StatCounter from '@/components/StatCounter';
import Link from 'next/link';
import { jobs, categories, companies } from '@/lib/data';

export default function HomePage() {
  const featuredJobs = jobs.filter((j) => j.featured);
  const latestJobs = jobs.slice(0, 6);

  return (
    <>
      <Navbar />
      <div className="mesh-gradient" />

      {/* Hero Section */}
      <section id="hero" className="relative pt-36 pb-24 overflow-hidden">
        {/* Decorative orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/8 rounded-full blur-[150px] animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-40 right-1/4 w-48 h-48 bg-accent/8 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />

        <div className="container relative z-10 text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 badge badge-primary mb-6 text-sm">
              ✨ Trusted by 50,000+ professionals
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6 animate-fade-in-up stagger-1" style={{ opacity: 0 }}>
            Find Your{' '}
            <span className="gradient-text">Dream Job</span>
            <br />
            <span className="text-3xl sm:text-4xl md:text-5xl text-muted font-medium">
              Build Your Future
            </span>
          </h1>

          <p className="text-lg text-muted max-w-2xl mx-auto mb-10 animate-fade-in-up stagger-2" style={{ opacity: 0 }}>
            Connect with top companies hiring in tech, design, and beyond.
            Browse thousands of curated opportunities and land your perfect role.
          </p>

          <div className="animate-fade-in-up stagger-3" style={{ opacity: 0 }}>
            <HeroSearch />
          </div>

          {/* Popular searches */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8 animate-fade-in-up stagger-4" style={{ opacity: 0 }}>
            <span className="text-sm text-muted">Popular:</span>
            {['React Developer', 'Product Designer', 'Data Scientist', 'DevOps', 'Remote'].map((term) => (
              <Link key={term} href={`/jobs?q=${encodeURIComponent(term)}`} className="tag hover:scale-105">
                {term}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="section !py-16 border-y border-border/50">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatCounter end={12500} suffix="+" label="Active Jobs" />
            <StatCounter end={8400} suffix="+" label="Companies" />
            <StatCounter end={50000} suffix="+" label="Job Seekers" />
            <StatCounter end={95} suffix="%" label="Success Rate" />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="section">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore by <span className="gradient-text">Category</span>
            </h2>
            <p className="text-muted max-w-lg mx-auto">
              Browse opportunities across the most in-demand fields
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat, i) => (
              <Link
                key={cat.name}
                href={`/jobs?q=${encodeURIComponent(cat.name)}`}
                className="card group text-center no-underline animate-fade-in-up"
                style={{ opacity: 0, animationDelay: `${i * 0.08}s` }}
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {cat.icon}
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">{cat.name}</h3>
                <p className="text-xs text-muted">{cat.count.toLocaleString()} jobs</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section id="featured-jobs" className="section !pt-0">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-3">
                Featured <span className="gradient-text">Jobs</span>
              </h2>
              <p className="text-muted">Hand-picked opportunities from top companies</p>
            </div>
            <Link href="/jobs" className="btn-secondary hidden md:inline-flex">
              View All Jobs →
            </Link>
          </div>

          <div className="grid gap-4">
            {featuredJobs.map((job, i) => (
              <div key={job.id} className="animate-fade-in-up" style={{ opacity: 0, animationDelay: `${i * 0.1}s` }}>
                <JobCard {...job} />
              </div>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link href="/jobs" className="btn-secondary">
              View All Jobs →
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Jobs Section */}
      <section id="latest-jobs" className="section !pt-0">
        <div className="container">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-3">
                Latest <span className="gradient-text">Openings</span>
              </h2>
              <p className="text-muted">Fresh opportunities posted recently</p>
            </div>
          </div>

          <div className="grid gap-4">
            {latestJobs.map((job, i) => (
              <div key={job.id} className="animate-fade-in-up" style={{ opacity: 0, animationDelay: `${i * 0.08}s` }}>
                <JobCard {...job} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Companies */}
      <section id="top-companies" className="section bg-surface/50 border-y border-border/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Top <span className="gradient-text">Companies Hiring</span>
            </h2>
            <p className="text-muted max-w-lg mx-auto">
              Join teams at companies shaping the future of technology
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {companies.slice(0, 8).map((company, i) => (
              <Link
                key={company.name}
                href="/companies"
                className="card group text-center no-underline animate-fade-in-up"
                style={{ opacity: 0, animationDelay: `${i * 0.08}s` }}
              >
                <div className="text-4xl mb-3">{company.logo}</div>
                <h3 className="text-sm font-semibold text-foreground mb-1">{company.name}</h3>
                <p className="text-xs text-muted mb-2">{company.industry}</p>
                <div className="flex items-center justify-center gap-3 text-xs text-muted">
                  <span>⭐ {company.rating}</span>
                  <span>•</span>
                  <span>{company.jobs} jobs</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="section">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How <span className="gradient-text">HireFlow</span> Works
            </h2>
            <p className="text-muted max-w-lg mx-auto">
              Land your dream job in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                icon: '🔍',
                title: 'Search & Discover',
                desc: 'Browse thousands of jobs filtered by role, location, salary, and more. Our AI-powered matching helps surface the best fits.',
              },
              {
                step: '02',
                icon: '📄',
                title: 'Apply with Ease',
                desc: 'One-click applications with your saved profile. Track all your applications in one beautiful dashboard.',
              },
              {
                step: '03',
                icon: '🎉',
                title: 'Get Hired',
                desc: 'Connect directly with hiring managers. Get interview prep tips and salary negotiation support.',
              },
            ].map((item, i) => (
              <div
                key={item.step}
                className="relative card text-center group animate-fade-in-up"
                style={{ opacity: 0, animationDelay: `${i * 0.15}s` }}
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-xs font-mono font-bold text-primary bg-surface border border-primary/30 rounded-full w-8 h-8 flex items-center justify-center">
                  {item.step}
                </div>
                <div className="text-5xl mb-4 mt-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="section">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-surface to-secondary/10 border border-border p-12 md:p-20 text-center">
            {/* Decorative */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-[100px]" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Ready to Take the{' '}
                <span className="gradient-text">Next Step?</span>
              </h2>
              <p className="text-muted text-lg max-w-xl mx-auto mb-8">
                Join thousands of professionals who found their dream careers through HireFlow.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/register" className="btn-primary text-lg px-10 py-4">
                  <span>Create Free Account</span>
                </Link>
                <Link href="/jobs" className="btn-secondary text-lg px-10 py-4">
                  Browse Jobs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
