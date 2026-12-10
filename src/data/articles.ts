export interface Article {
  title: string
  description: string
  category: string
  image: string
  /** ISO date, e.g. 2025-12-22 */
  publishDate: string
  href: string
}

export const articles: Article[] = [
  {
    category: 'Branding',
    title: "A Beginner's Guide to Webflow to Development",
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam et lacinia mi.',
    image: 'https://cdn.21st.dev/assets/mirror/b1/b1177c0755f746a3864277b0a089b7c6a89cf374ed1fe36666e4adf5c473cc1e.jpg',
    publishDate: '2025-12-22',
    href: '/blog/webflow-to-development',
  },
  {
    category: 'ArtDirection',
    title: 'The Ultimate Checklist for SEO Performance',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam et lacinia mi.',
    image: 'https://cdn.21st.dev/assets/mirror/56/56eec2c41db77472758692502d75accb6c923ecec986bce58bafe1fb9f233b4f.jpg',
    publishDate: '2025-11-11',
    href: '/blog/seo-performance-checklist',
  },
  {
    category: 'DesignSystem',
    title: 'The Evolution of Design: From Past to Present',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam et lacinia mi.',
    image: 'https://cdn.21st.dev/assets/mirror/c1/c1f7a98c5bf068254308b7dca62217f47a7c852fe792d6e37dbc81f5b262b6e8.jpg',
    publishDate: '2025-10-09',
    href: '/blog/evolution-of-design',
  },
]
