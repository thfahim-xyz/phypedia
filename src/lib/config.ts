/**
 * Central, dependency-free site configuration.
 *
 * Kept free of `astro:content` imports on purpose so it can be used from
 * `astro.config.mjs`, `content.config.ts`, components, and pages alike.
 * Everything a site owner is likely to edit lives here.
 */

export const SITE = {
  title: 'Phypedia',
  description:
    'A personal collection of notes for exploring physics through concepts, intuition, and mathematics.',
  /** Production URL (used for the sitemap and canonical links). */
  url: 'https://phypedia.vercel.app',
  /** Copyright holder shown in the footer and printed pages. */
  author: 'T. H. Fahim',
  /** Footer and About page links. Icon names come from Starlight's built-in set. */
  socials: [
    { label: 'Email', href: 'mailto:thfahim.xyz@gmail.com', icon: 'email' },
    { label: 'GitHub', href: 'https://github.com/thfahim-xyz', icon: 'github' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/thfahim', icon: 'linkedin' },
    { label: 'Facebook', href: 'https://facebook.com/thfahim.xyz', icon: 'facebook' },
    { label: 'Instagram', href: 'https://instagram.com/thfahim.xyz', icon: 'instagram' },
  ],
} as const;

export interface DomainMeta {
  title: string;
  description: string;
  /**
   * A standalone domain is itself a book: its chapters live directly inside it
   * (Domain > Chapter > Section) instead of inside nested books.
   */
  standalone?: boolean;
}

/**
 * Optional display metadata for domains, keyed by the directory name with its
 * numeric prefix removed (`01-cp/` -> `cp`). A domain that is missing here still
 * works: its title is derived from the directory name and it is treated as a
 * regular domain that contains books.
 */
export const DOMAINS: Record<string, DomainMeta> = {
  'fundamentals': {
    title: 'Fundamentals',
    description: 'A foundation for the study of physics, bringing together the essential concepts, principles, and mathematical tools required to understand and describe the natural world. From physical quantities and measurements to the mathematical language of physical theories, these subjects establish the groundwork for exploring the broader landscape of physics.',
    standalone: false,
  },
  cp: {
    title: 'Classical Physics',
    description: 'The study of physical phenomena through the established theories of classical physics, describing the motion of matter, the behavior of continuous media, electromagnetic interactions, and the properties of light. Its principles provide a comprehensive framework for understanding macroscopic systems and the physical processes governing their behavior.',
  },
  sp: {
    title: 'Statistical Physics',
    description: 'The study of macroscopic physical behavior through the collective properties and statistical description of microscopic constituents. Bringing together thermodynamics and statistical mechanics, this domain explores the relationships between microscopic dynamics, probability, and the emergent properties of matter, including heat, entropy, and thermal equilibrium.',
  },
  rp: {
    title: 'Relativistic Physics',
    description: 'The study of space, time, motion, and gravitation beyond the framework of Newtonian physics. Built upon Einstein\'s theories of special and general relativity, this domain explores the structure of spacetime, the relativistic behavior of matter and energy, and the geometric nature of gravity.',
  },
  qp: {
    title: 'Quantum Physics',
    description: 'The study of nature at its most fundamental microscopic scales, where classical descriptions give way to the principles of quantum theory. This domain explores the behavior of matter and radiation through quantum states, probability amplitudes, and fundamental interactions, revealing the underlying framework of atomic and subatomic phenomena.',
  },
};
