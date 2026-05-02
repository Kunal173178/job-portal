import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StatCounter from '@/components/StatCounter';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About HireFlow — Our Mission',
  description: 'Learn about HireFlow, our mission to connect talent with opportunity, and the team behind the platform.',
};

export default function AboutPage() {
  const team = [
    { name: 'Aisha Patel', role: 'CEO & Co-founder', emoji: '👩‍💼' },
    { name: 'Marcus Chen', role: 'CTO & Co-founder', emoji: '👨‍💻' },
    { name: 'Sofia Rodriguez', role: 'Head of Design', emoji: '👩‍🎨' },
    { name: 'James Okafor', role: 'Head of Engineering', emoji: '👨‍🔧' },
  ];

  const values = [
    { icon: '🎯', title: 'Mission-Driven', desc: 'Every feature we build helps someone find meaningful work or the perfect teammate.' },
    { icon: '🤝', title: 'Transparency', desc: 'Salary ranges, company culture, and real reviews — no hidden information.' },
    { icon: '🌍', title: 'Inclusivity', desc: 'We build for everyone. Remote-first, accessible design, and global reach.' },
    { icon: '⚡', title: 'Speed', desc: 'Fast applications, quick responses, and instant notifications to keep you moving.' },
  ];

  return (
    <>
      <Navbar />
      <div className="mesh-gradient" />
      <main className="relative z-10 pt-28 pb-20">
        <div className="container">
          {/* Hero */}
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <div className="badge badge-primary mb-6">About Us</div>
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              We&apos;re Building the Future of{' '}
              <span className="gradient-text">Hiring</span>
            </h1>
            <p className="text-lg text-muted leading-relaxed">
              HireFlow was born from a simple idea: job hunting shouldn&apos;t be painful.
              We&apos;re a team of engineers, designers, and recruiters on a mission to
              make hiring faster, fairer, and more human.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20 py-12 border-y border-border/50">
            <StatCounter end={12500} suffix="+" label="Active Jobs" />
            <StatCounter end={8400} suffix="+" label="Companies" />
            <StatCounter end={50000} suffix="+" label="Users" />
            <StatCounter end={2019} label="Founded" duration={1500} />
          </div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
              Our <span className="gradient-text">Values</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((v, i) => (
                <div key={v.title} className="card animate-fade-in-up" style={{ opacity: 0, animationDelay: `${i * 0.1}s` }}>
                  <div className="text-3xl mb-3">{v.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{v.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div className="mb-20">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
              Meet the <span className="gradient-text">Team</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {team.map((member, i) => (
                <div key={member.name} className="card text-center animate-fade-in-up" style={{ opacity: 0, animationDelay: `${i * 0.1}s` }}>
                  <div className="text-5xl mb-4">{member.emoji}</div>
                  <h3 className="font-semibold text-sm">{member.name}</h3>
                  <p className="text-xs text-muted mt-1">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center card-flat p-12 bg-gradient-to-br from-primary/10 to-secondary/5">
            <h2 className="text-2xl font-bold mb-3">Want to join our team?</h2>
            <p className="text-muted mb-6">We&apos;re always looking for talented people.</p>
            <Link href="/jobs" className="btn-primary"><span>View Open Roles</span></Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
