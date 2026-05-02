import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="main-footer" className="border-t border-border bg-surface/50 pt-16 pb-8">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 text-xl font-bold no-underline mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-sm font-black">
                H
              </div>
              <span className="gradient-text">HireFlow</span>
            </Link>
            <p className="text-muted text-sm leading-relaxed mb-6">
              Connecting exceptional talent with innovative companies. Your next career move starts here.
            </p>
            <div className="flex gap-3">
              {['X', 'in', 'gh'].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted text-xs font-bold hover:border-primary hover:text-primary-light hover:bg-primary/10 transition-all duration-300"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* For Job Seekers */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
              For Job Seekers
            </h4>
            <ul className="space-y-3">
              {['Browse Jobs', 'Remote Jobs', 'Salary Guide', 'Career Advice', 'Resume Builder'].map((item) => (
                <li key={item}>
                  <Link
                    href="/jobs"
                    className="text-muted text-sm hover:text-primary-light transition-colors duration-200 no-underline"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Employers */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
              For Employers
            </h4>
            <ul className="space-y-3">
              {['Post a Job', 'Talent Search', 'Pricing', 'Enterprise', 'Recruitment API'].map((item) => (
                <li key={item}>
                  <Link
                    href="/jobs"
                    className="text-muted text-sm hover:text-primary-light transition-colors duration-200 no-underline"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {['About Us', 'Blog', 'Press', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    href="/about"
                    className="text-muted text-sm hover:text-primary-light transition-colors duration-200 no-underline"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="divider !my-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted">
          <p>© 2026 HireFlow. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary-light transition-colors no-underline text-muted">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary-light transition-colors no-underline text-muted">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-primary-light transition-colors no-underline text-muted">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
