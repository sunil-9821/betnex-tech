export interface Article {
  title: string
  description: string
  category: string
  image: string
  /** ISO date, e.g. 2025-12-22 */
  publishDate: string
  href: string
  author: string
  avatar: string
  authorSuffix?: string
}

export const articles: Article[] = [
  {
    category: 'AI',
    title: 'Revolutionizing Documentation with GPT-5',
    description:
      'Discover how the introduction of GPT-5 enables dynamic, context-aware technical documentation with real-time code samples and instant Q&A for developers.',
    image: 'https://assets.aceternity.com/components/contact-with-dither-image.webp',
    publishDate: '2026-06-02',
    href: '#',
    author: 'Jules Winnfield',
    avatar: 'https://assets.aceternity.com/avatars/3.webp',
    authorSuffix: ' +1',
  },
  {
    category: 'Design',
    title: 'Design Trends for Web Apps in 2026',
    description:
      'A look at the newest UI patterns that are shaping highly interactive and accessible web applications, with practical implementation examples.',
    image: 'https://assets.aceternity.com/components/cta-with-centered-text.webp',
    publishDate: '2026-04-14',
    href: '#',
    author: 'Samantha Carter',
    avatar: 'https://assets.aceternity.com/avatars/5.webp',
  },
  {
    category: 'Frontend',
    title: 'Edge Computing: Scaling React at the Edge',
    description:
      'Explore practical strategies to optimize and deploy React applications using edge networks, ensuring lightning-fast UX worldwide.',
    image: 'https://assets.aceternity.com/components/hero-with-chat-input.webp',
    publishDate: '2026-03-28',
    href: '#',
    author: 'Tyler Durden',
    avatar: 'https://assets.aceternity.com/avatars/1.webp',
    authorSuffix: ' +1',
  },
]

export interface MorePost {
  title: string
  category: string
  image: string
  /** ISO date, e.g. 2026-02-17 */
  publishDate: string
}

export const morePosts: MorePost[] = [
  {
    category: 'CSS',
    title: 'Advanced Animation in CSS: Fluid and Natural Patterns',
    image:
      'https://assets.aceternity.com/components/team-section-with-light-background.webp',
    publishDate: '2026-02-17',
  },
  {
    category: 'Backend',
    title: 'Serverless Functions: Real-World Use-Cases',
    image: 'https://assets.aceternity.com/components/meeting-illustration.webp',
    publishDate: '2026-01-21',
  },
  {
    category: 'AI',
    title: 'Enhancing UX with AI Personalization',
    image:
      'https://assets.aceternity.com/components/blog-with-search-magazine.webp',
    publishDate: '2025-12-11',
  },
  {
    category: 'Performance',
    title: 'Optimizing Mobile Performance with Modern Tooling',
    image:
      'https://assets.aceternity.com/components/logo-cloud-with-swap-animation.webp',
    publishDate: '2025-11-15',
  },
  {
    category: 'Open Source',
    title: 'Open Source in 2026: Collaboration at Scale',
    image: 'https://assets.aceternity.com/components/clouds.webp',
    publishDate: '2025-10-23',
  },
  {
    category: 'Design',
    title: 'From Sketch to Production: Figma Plugins You Need',
    image: 'https://assets.aceternity.com/components/terminal.webp',
    publishDate: '2025-09-14',
  },
  {
    category: 'Testing',
    title: 'Zero-Config Testing: Simplify Developer Experience',
    image:
      'https://assets.aceternity.com/components/multi-illustration-bento.webp',
    publishDate: '2025-08-30',
  },
  {
    category: 'DevOps',
    title: 'Build Once, Deploy Everywhere: Cross-Platform Stacks in 2026',
    image:
      'https://assets.aceternity.com/components/simple-login-with-grid-lines.webp',
    publishDate: '2025-07-18',
  },
]
