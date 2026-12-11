/**
 * Personal site configuration.
 *
 * Everything that is specific to the person running this site lives here (and in
 * `src/content/`). Forks of the open-source theme only need to change this file and
 * the content collections.
 */
export const site = {
  /** Production URL, used for canonical links and the sitemap. */
  url: 'https://example.com',
  title: 'Your Name',
  description: 'Robotics engineer and developer.',
  author: {
    name: 'Your Name',
    role: 'Robotics engineer & developer',
    email: 'hello@example.com',
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/B-ramB' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ],
  /** Homepage sections, in order. The ids double as anchor links in the navigation. */
  nav: [
    { id: 'build', label: 'Build' },
    { id: 'learn', label: 'Learn' },
    { id: 'share', label: 'Share' },
    { id: 'contact', label: 'Contact' },
  ],
} as const;

export type SiteConfig = typeof site;
