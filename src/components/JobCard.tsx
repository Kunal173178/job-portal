import Link from 'next/link';

export interface JobCardProps {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  type: string;
  salary: string;
  tags: string[];
  posted: string;
  featured?: boolean;
}

export default function JobCard({
  id,
  title,
  company,
  companyLogo,
  location,
  type,
  salary,
  tags,
  posted,
  featured = false,
}: JobCardProps) {
  const typeBadge =
    type === 'Full-time'
      ? 'badge-primary'
      : type === 'Remote'
      ? 'badge-secondary'
      : type === 'Contract'
      ? 'badge-accent'
      : 'badge-warning';

  return (
    <Link href={`/jobs/${id}`} className="no-underline block">
      <div
        className={`card group relative overflow-hidden ${
          featured ? 'border-primary/50 animate-pulse-glow' : ''
        }`}
      >
        {featured && (
          <div className="absolute top-0 right-0">
            <div className="badge badge-accent text-[0.7rem] rounded-none rounded-bl-lg">
              ⭐ Featured
            </div>
          </div>
        )}

        <div className="flex items-start gap-4">
          {/* Company Logo */}
          <div className="w-12 h-12 rounded-xl bg-surface-lighter border border-border flex items-center justify-center text-xl shrink-0 group-hover:border-primary/50 transition-all duration-300">
            {companyLogo}
          </div>

          <div className="flex-1 min-w-0">
            {/* Title & Company */}
            <h3 className="text-base font-semibold text-foreground mb-1 group-hover:text-primary-light transition-colors duration-200 truncate">
              {title}
            </h3>
            <p className="text-sm text-muted mb-3">{company}</p>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 mb-3 text-sm text-muted">
              <span className="flex items-center gap-1">📍 {location}</span>
              <span className="flex items-center gap-1">💰 {salary}</span>
              <span className={`badge ${typeBadge}`}>{type}</span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {tags.slice(0, 4).map((tag) => (
                <span key={tag} className="tag text-xs">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Posted Time */}
          <div className="text-xs text-muted shrink-0 hidden sm:block">
            {posted}
          </div>
        </div>
      </div>
    </Link>
  );
}
