export interface Metric {
  value: string;
  label: string;
}

export interface ProjectExtra {
  slug: string;
  accent: string;
  company: string;
  companyUrl: string;
  period: string;
  role: string;
  challenge: string;
  solution: string;
  images: { src: string; alt: string }[];
  metrics: Metric[];
  tags: string[];
  titleEs: string;
  titleEn: string;
  categoryEs: string;
  categoryEn: string;
}

export const projects: ProjectExtra[] = [
  {
    slug: 'kueski-ai-support',
    accent: '#7C3AED',
    company: 'Kueski',
    companyUrl: 'https://kueski.com',
    period: 'Aug 2024 – Present',
    role: 'Lead Software Engineer',
    challenge:
      'Kueski\'s support team handled 50K+ monthly tickets manually. 70% were repetitive loan eligibility and payment queries — burning analyst time and stalling customer decisions.',
    solution:
      'Built an ASP.NET Core Web API service exposing the AI triage layer via gRPC to the main platform. Deployed as an Azure Function app with auto-scaling, integrated GPT-4 Turbo + RAG over an internal knowledge base. Used Redis to cache frequent query embeddings and Azure Service Bus to fan out resolved tickets to downstream analytics pipelines.',
    images: [
      { src: '/images/kueski-app-home.webp', alt: 'Kueski app home screen' },
      { src: '/images/kueski-loan.webp', alt: 'Kueski personal loan flow' },
      { src: '/images/kueski-pay.webp', alt: 'KueskiPay B2B merchant portal' },
    ],
    metrics: [
      { value: '40%', label: 'Ticket volume reduced' },
      { value: '78%', label: 'Faster first response' },
      { value: '~$200K', label: 'Annual cost savings' },
    ],
    tags: ['ASP.NET Core', 'gRPC', 'Azure Functions', 'RAG', 'Redis', 'Azure Service Bus', 'Docker'],
    titleEs: 'Sistema de Soporte con IA',
    titleEn: 'AI Customer Support System',
    categoryEs: 'IA / FinTech',
    categoryEn: 'AI / FinTech',
  },
  {
    slug: 'kueski-dashboard',
    accent: '#059669',
    company: 'Kueski',
    companyUrl: 'https://kueski.com',
    period: 'Aug 2024 – Present',
    role: 'Lead Software Engineer',
    challenge:
      'Financial analysts were approving loans using dashboards refreshed every 24–48 hours. Stale data caused mis-pricing, delayed approvals, and compliance risk during volatile market periods.',
    solution:
      'Designed an event-driven data pipeline: loan events published to Azure Service Bus, consumed by an ASP.NET Core background service that aggregates and writes to Redis. The frontend receives sub-second updates via ASP.NET Core WebSocket hub. Historical queries hit Azure SQL via Entity Framework Core on a read replica, with Dapper for performance-critical cohort queries.',
    images: [
      { src: '/images/project-financial-dashboard.webp', alt: 'KueskiPay merchant dashboard' },
      { src: '/images/kueski-app-home.webp', alt: 'Kueski analytics overview' },
      { src: '/images/kueski-loan.webp', alt: 'Kueski loan flow UI' },
    ],
    metrics: [
      { value: '35%', label: 'Page load improvement' },
      { value: '<1s', label: 'Data refresh latency' },
      { value: '30%', label: 'Analyst productivity gain' },
    ],
    tags: ['ASP.NET Core', 'Azure Service Bus', 'EF Core', 'Dapper', 'Redis', 'WebSockets', 'Azure SQL'],
    titleEs: 'Dashboard Financiero en Tiempo Real',
    titleEn: 'Real-Time Financial Dashboard',
    categoryEs: 'FinTech / Backend',
    categoryEn: 'FinTech / Backend',
  },
  {
    slug: 'retool-platform',
    accent: '#D97706',
    company: 'Retool',
    companyUrl: 'https://retool.com',
    period: 'Apr 2021 – Jul 2024',
    role: 'Senior Backend Engineer',
    challenge:
      'Retool\'s internal tooling backends were a patchwork of services with inconsistent APIs, duplicated auth middleware, and no shared contracts — causing P0 incidents every sprint and slowing every new feature by 3–4 weeks.',
    solution:
      'Migrated core services to .NET Core (ASP.NET Core Minimal APIs) and replaced ad-hoc data access with Dapper for raw performance and EF Core for complex domain models. Introduced Kafka as the event backbone for async job dispatch. Deployed all services on Kubernetes (AKS) with Docker, unified auth via Azure AD B2C and ASP.NET Identity middleware.',
    images: [
      { src: '/images/project-tooling-platform.jpg', alt: 'Retool builder interface' },
      { src: '/images/retool-multimodal-01.svg', alt: 'Retool multimodal AI builder' },
      { src: '/images/retool-multimodal-02.svg', alt: 'Retool workflow automation' },
      { src: '/images/retool-multimodal-03.svg', alt: 'Retool app deployment' },
    ],
    metrics: [
      { value: '45%', label: 'System throughput gain' },
      { value: '30%', label: 'Query latency reduction' },
      { value: '25%', label: 'Developer productivity gain' },
    ],
    tags: ['.NET Core', 'ASP.NET Core', 'Dapper', 'EF Core', 'Kafka', 'Azure AKS', 'Docker', 'Azure AD B2C'],
    titleEs: 'Plataforma de Herramientas Internas',
    titleEn: 'Internal Tooling Platform',
    categoryEs: 'Backend / Infraestructura',
    categoryEn: 'Backend / Infrastructure',
  },
  {
    slug: 'factorial-hr',
    accent: '#DB2777',
    company: 'Factorial',
    companyUrl: 'https://factorialhr.com',
    period: 'Jan 2019 – Mar 2021',
    role: 'Mid-Level Full Stack Engineer',
    challenge:
      'Factorial\'s HR modules were built on a mix of legacy Rails views and ad-hoc React components — leading to stale UI after mutations, inconsistent loading states, and frustrated HR managers abandoning workflows midway.',
    solution:
      'Rebuilt the scheduling, attendance, and employee profile backend as an ASP.NET Core Web API with a clean SQL Server schema managed by EF Core migrations. Integrated Azure Service Bus for async notifications (payroll events, approval flows). On the frontend, introduced React Query for server-state sync. Implemented OAuth2/OIDC with PKCE via Azure AD B2C for per-tenant SSO.',
    images: [
      { src: '/images/project-hr-platform.webp', alt: 'Factorial managers dashboard' },
      { src: '/images/factorial-hr-core.webp', alt: 'Factorial HR core module' },
      { src: '/images/factorial-scheduling.png', alt: 'Factorial auto scheduling' },
      { src: '/images/factorial-automation.png', alt: 'Factorial admin automation' },
    ],
    metrics: [
      { value: '25%', label: 'User engagement lift' },
      { value: '40%', label: 'Less UI inconsistency' },
      { value: '3×', label: 'Faster feature delivery' },
    ],
    tags: ['ASP.NET Core', 'EF Core', 'SQL Server', 'Azure Service Bus', 'OAuth2/OIDC', 'React', 'Redux', 'Docker'],
    titleEs: 'Plataforma HR Escalable',
    titleEn: 'Scalable HR Platform',
    categoryEs: 'HR / Full Stack',
    categoryEn: 'HR / Full Stack',
  },
  {
    slug: 'holded-accounting',
    accent: '#0891B2',
    company: 'Holded',
    companyUrl: 'https://holded.com',
    period: 'Jul 2016 – Dec 2018',
    role: 'Junior Frontend Engineer',
    challenge:
      'Holded was migrating a legacy SaaS accounting platform to a modern React frontend while maintaining daily releases. No shared component library, inconsistent styling, and zero E2E test coverage made every refactor a regression risk.',
    solution:
      'Built the invoicing, financial control, and inventory modules in React + TypeScript with Material UI. Integrated REST API data flows for live transaction feeds and real-time account balances. Managed all client state with Redux. Added Jest unit tests and a Cypress E2E suite, achieving 80% coverage on new modules.',
    images: [
      { src: '/images/holded-hero.webp', alt: 'Holded business management hero' },
      { src: '/images/holded-home1.png', alt: 'Holded invoicing module' },
      { src: '/images/holded-home2.png', alt: 'Holded financial control' },
      { src: '/images/holded-home3.webp', alt: 'Holded team & payroll module' },
    ],
    metrics: [
      { value: '60%', label: 'UI inconsistencies fixed' },
      { value: '0→80%', label: 'Test coverage gain' },
      { value: '4mo', label: 'Migration timeline' },
    ],
    tags: ['React', 'TypeScript', 'Material UI', 'Redux', 'REST API', 'Jest', 'Cypress', 'CSS3'],
    titleEs: 'Módulos de Contabilidad',
    titleEn: 'Accounting Modules',
    categoryEs: 'FinTech / Frontend',
    categoryEn: 'FinTech / Frontend',
  },
  {
    slug: 'kueski-copilot',
    accent: '#7C3AED',
    company: 'Kueski',
    companyUrl: 'https://kueski.com',
    period: 'Aug 2024 – Present',
    role: 'Lead Software Engineer',
    challenge:
      'Internal analysts were spending 35% of their workday on repetitive data look-ups — pulling loan cohort data, running the same queries, and copy-pasting numbers into stakeholder reports.',
    solution:
      'Designed an intelligent analyst copilot backed by an ASP.NET Core service that translates natural-language questions to parameterised SQL via LLM function calling. Results stream back through a SignalR hub to the React dashboard. Azure Functions handle scheduled report generation. Redis caches repeated query results. All services run on AKS with horizontal autoscaling.',
    images: [
      { src: '/images/project-ai-copilot.webp', alt: 'Kueski AI copilot interface' },
      { src: '/images/project-financial-dashboard.webp', alt: 'Kueski analytics dashboard' },
      { src: '/images/kueski-pay.webp', alt: 'KueskiPay merchant analytics' },
    ],
    metrics: [
      { value: '~30%', label: 'Analyst time saved' },
      { value: '10×', label: 'Faster data retrieval' },
      { value: '100%', label: 'Adoption within 2 weeks' },
    ],
    tags: ['ASP.NET Core', 'SignalR', 'Azure Functions', 'LLM APIs', 'Redis', 'Azure SQL', 'Azure AKS'],
    titleEs: 'Copiloto de Datos con IA',
    titleEn: 'AI-Powered Data Copilot',
    categoryEs: 'IA / Backend',
    categoryEn: 'AI / Backend',
  },
];
