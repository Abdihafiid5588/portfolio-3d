export type SocialLink = {
  platform: string
  url: string
  handle: string
}

export type SpotlightProject = {
  name: string
  description: string
  tech: string[]
}

export type SiteConfig = {
  name: string
  role: string
  tagline: string
  location: string
  availability: string
  socials: SocialLink[]
  skills: string[]
  spotlightProjects: SpotlightProject[]
}

export const siteConfig: SiteConfig = {
  name: 'Abdihafiid',
  role: 'Full-Stack Developer',
  tagline:
    'Building immersive 3D interfaces with robust, enterprise-grade backends that scale gracefully.',
  location: 'Remote • Open to relocation',
  availability: 'Booking Q1 2025 collaborations',
  socials: [
    {
      platform: 'GitHub',
      url: 'https://github.com/abdihafiid',
      handle: '@abdihafiid',
    },
    {
      platform: 'LinkedIn',
      url: 'https://www.linkedin.com/in/abdihafiid',
      handle: 'linkedin.com/in/abdihafiid',
    },
    {
      platform: 'X (Twitter)',
      url: 'https://x.com/abdihafiid',
      handle: '@abdihafiid',
    },
    {
      platform: 'Email',
      url: 'mailto:hello@abdihafiid.dev',
      handle: 'hello@abdihafiid.dev',
    },
  ],
  skills: [
    'TypeScript',
    'React & Vite',
    'Three.js / React Three Fiber',
    'Node.js',
    'GraphQL & REST APIs',
    'PostgreSQL & Prisma',
    'Tailwind CSS',
    'DevOps & CI/CD',
  ],
  spotlightProjects: [
    {
      name: 'NebulaXR Platform',
      description:
        'WebXR collaboration suite blending real-time data visualisation with spatial interfaces.',
      tech: ['React', 'Three.js', 'WebRTC', 'NestJS'],
    },
    {
      name: 'PulseKit Analytics',
      description:
        'End-to-end observability dashboard for distributed microservices and IoT devices.',
      tech: ['Next.js', 'tRPC', 'GraphQL', 'ClickHouse'],
    },
    {
      name: 'Chimera Playgrounds',
      description:
        'Immersive learning modules with procedurally generated 3D environments for STEM teams.',
      tech: ['React Three Fiber', 'Tailwind CSS', 'Supabase'],
    },
  ],
}
