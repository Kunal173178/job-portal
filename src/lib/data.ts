export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  type: string;
  salary: string;
  tags: string[];
  posted: string;
  featured: boolean;
  description: string;
  requirements: string[];
  benefits: string[];
  companyDescription: string;
}

export const jobs: Job[] = [
  {
    id: 'senior-frontend-engineer',
    title: 'Senior Frontend Engineer',
    company: 'TechNova Inc.',
    companyLogo: '🚀',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$150k - $200k',
    tags: ['React', 'TypeScript', 'Next.js', 'Tailwind'],
    posted: '2h ago',
    featured: true,
    description: 'We are looking for a Senior Frontend Engineer to join our product team and help build the next generation of our platform. You will work closely with designers and backend engineers to deliver pixel-perfect, performant user interfaces.',
    requirements: ['5+ years of frontend development experience', 'Expert in React and TypeScript', 'Experience with Next.js App Router', 'Strong understanding of CSS and responsive design', 'Experience with testing frameworks (Jest, Playwright)'],
    benefits: ['Competitive salary + equity', 'Unlimited PTO', 'Remote-friendly', 'Health, dental, vision insurance', '$5k annual learning budget'],
    companyDescription: 'TechNova is a fast-growing startup building AI-powered productivity tools for developers.',
  },
  {
    id: 'backend-engineer-python',
    title: 'Backend Engineer — Python',
    company: 'DataStream Labs',
    companyLogo: '⚡',
    location: 'Remote',
    type: 'Remote',
    salary: '$130k - $170k',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'AWS'],
    posted: '5h ago',
    featured: true,
    description: 'Join our backend team to design and build scalable APIs and data pipelines that power our analytics platform serving millions of users worldwide.',
    requirements: ['4+ years Python development', 'Experience with FastAPI or Django', 'Strong SQL and database design skills', 'AWS/GCP cloud experience', 'Understanding of microservices architecture'],
    benefits: ['Fully remote team', 'Stock options', 'Flexible hours', '4-day work week option', 'Annual team retreats'],
    companyDescription: 'DataStream Labs provides real-time analytics infrastructure for enterprise clients.',
  },
  {
    id: 'product-designer',
    title: 'Product Designer',
    company: 'DesignCraft Studio',
    companyLogo: '🎨',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$120k - $160k',
    tags: ['Figma', 'UI/UX', 'Design Systems', 'Prototyping'],
    posted: '1d ago',
    featured: false,
    description: 'We need a talented Product Designer to create beautiful, intuitive interfaces for our SaaS platform. You will own the design process from research to final implementation handoff.',
    requirements: ['3+ years of product design experience', 'Expert in Figma', 'Strong portfolio showcasing web/mobile apps', 'Experience building design systems', 'Understanding of accessibility standards'],
    benefits: ['Creative freedom', 'Modern office in Manhattan', 'Health benefits', 'Conference budget', 'Sabbatical after 3 years'],
    companyDescription: 'DesignCraft Studio is a design-first software company building beautiful tools for creative professionals.',
  },
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    company: 'CloudScale Systems',
    companyLogo: '☁️',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$140k - $180k',
    tags: ['Kubernetes', 'Docker', 'Terraform', 'CI/CD'],
    posted: '2d ago',
    featured: false,
    description: 'Help us build and maintain our cloud infrastructure. You will work on CI/CD pipelines, container orchestration, and infrastructure-as-code to keep our services running at scale.',
    requirements: ['4+ years DevOps/SRE experience', 'Strong Kubernetes and Docker skills', 'Experience with Terraform or Pulumi', 'CI/CD pipeline design', 'Linux system administration'],
    benefits: ['Competitive salary', 'Equity package', 'Hybrid work (3 days remote)', 'Home office stipend', 'Wellness program'],
    companyDescription: 'CloudScale Systems provides cloud infrastructure solutions for high-growth startups.',
  },
  {
    id: 'ml-engineer',
    title: 'Machine Learning Engineer',
    company: 'NeuralPath AI',
    companyLogo: '🧠',
    location: 'Remote',
    type: 'Remote',
    salary: '$160k - $220k',
    tags: ['Python', 'PyTorch', 'MLOps', 'LLMs'],
    posted: '3d ago',
    featured: true,
    description: 'Join our ML team to build and deploy large language models and AI systems. You will work on cutting-edge NLP research and turn it into production-ready features.',
    requirements: ['MS/PhD in CS or related field', 'Deep experience with PyTorch/TensorFlow', 'Publication record in NLP/ML', 'Experience fine-tuning LLMs', 'Strong software engineering skills'],
    benefits: ['Top-of-market compensation', 'GPU compute budget', 'Research publication support', 'Flexible schedule', 'Visa sponsorship'],
    companyDescription: 'NeuralPath AI is building the next generation of AI assistants for enterprise knowledge management.',
  },
  {
    id: 'fullstack-developer',
    title: 'Full Stack Developer',
    company: 'BuildRight Co.',
    companyLogo: '🔧',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$125k - $165k',
    tags: ['Node.js', 'React', 'MongoDB', 'GraphQL'],
    posted: '4d ago',
    featured: false,
    description: 'We are looking for a Full Stack Developer to build features end-to-end in our project management platform used by teams at Fortune 500 companies.',
    requirements: ['3+ years full stack experience', 'Proficient in Node.js and React', 'Database design (SQL and NoSQL)', 'REST and GraphQL API design', 'Agile development experience'],
    benefits: ['Competitive pay', '401k matching', 'Paid parental leave', 'Transit benefits', 'Monthly team events'],
    companyDescription: 'BuildRight Co. makes project management tools that teams actually love using.',
  },
  {
    id: 'mobile-developer-react-native',
    title: 'Mobile Developer — React Native',
    company: 'AppVelocity',
    companyLogo: '📱',
    location: 'Los Angeles, CA',
    type: 'Contract',
    salary: '$90/hr - $120/hr',
    tags: ['React Native', 'TypeScript', 'iOS', 'Android'],
    posted: '5d ago',
    featured: false,
    description: 'Build beautiful, cross-platform mobile apps for our portfolio of consumer products. This is a 6-month contract with potential for full-time conversion.',
    requirements: ['3+ years React Native experience', 'Published apps on App Store/Play Store', 'TypeScript proficiency', 'Native module integration experience', 'Performance optimization skills'],
    benefits: ['Competitive hourly rate', 'Flexible hours', 'Remote-friendly', 'Latest MacBook Pro provided', 'Full-time conversion path'],
    companyDescription: 'AppVelocity builds consumer mobile apps in health, fitness, and lifestyle spaces.',
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    company: 'InsightMetrics',
    companyLogo: '📊',
    location: 'Chicago, IL',
    type: 'Full-time',
    salary: '$85k - $115k',
    tags: ['SQL', 'Python', 'Tableau', 'Statistics'],
    posted: '1w ago',
    featured: false,
    description: 'Analyze large datasets to derive actionable insights for our clients. You will create dashboards, run experiments, and present findings to stakeholders.',
    requirements: ['2+ years data analysis experience', 'Advanced SQL skills', 'Python (pandas, numpy)', 'Experience with BI tools (Tableau, Looker)', 'Statistical analysis skills'],
    benefits: ['Growth-focused culture', 'Learning stipend', 'Hybrid schedule', 'Health benefits', 'Annual bonus'],
    companyDescription: 'InsightMetrics helps mid-market companies make data-driven decisions.',
  },
];

export const companies = [
  { name: 'TechNova Inc.', logo: '🚀', industry: 'AI & Productivity', jobs: 12, rating: 4.8 },
  { name: 'DataStream Labs', logo: '⚡', industry: 'Analytics', jobs: 8, rating: 4.6 },
  { name: 'DesignCraft Studio', logo: '🎨', industry: 'Design Tools', jobs: 5, rating: 4.9 },
  { name: 'CloudScale Systems', logo: '☁️', industry: 'Cloud Infrastructure', jobs: 15, rating: 4.5 },
  { name: 'NeuralPath AI', logo: '🧠', industry: 'Artificial Intelligence', jobs: 10, rating: 4.7 },
  { name: 'BuildRight Co.', logo: '🔧', industry: 'Project Management', jobs: 7, rating: 4.4 },
  { name: 'AppVelocity', logo: '📱', industry: 'Mobile Apps', jobs: 6, rating: 4.3 },
  { name: 'InsightMetrics', logo: '📊', industry: 'Data Analytics', jobs: 4, rating: 4.5 },
];

export const categories = [
  { name: 'Engineering', icon: '💻', count: 1240 },
  { name: 'Design', icon: '🎨', count: 560 },
  { name: 'Product', icon: '📦', count: 430 },
  { name: 'Data Science', icon: '📊', count: 380 },
  { name: 'Marketing', icon: '📣', count: 290 },
  { name: 'Sales', icon: '🤝', count: 420 },
  { name: 'Finance', icon: '💰', count: 210 },
  { name: 'Operations', icon: '⚙️', count: 180 },
];
