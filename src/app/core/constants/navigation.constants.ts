/**
 * Navigation Constants
 * Define la estructura de navegación global
 */

export interface NavLink {
  type: 'button' | 'link';
  text: string;
  section?: string;
  href?: string;
  ariaLabel: string;
  route?: string;
}

export interface FooterLink {
  href: string;
  text: string;
  isExternal: boolean;
}

export interface FooterSection {
  ariaLabel: string;
  title: string;
  links: FooterLink[];
}

export const NAVIGATION_LINKS: NavLink[] = [
  {
    type: 'button',
    text: 'Libraries',
    section: 'libraries',
    ariaLabel: 'Go to libraries section',
  },
  {
    type: 'button',
    text: 'Features',
    section: 'features',
    ariaLabel: 'Go to features section',
  },
  {
    type: 'link',
    text: 'Docs',
    href: '/docs',
    ariaLabel: 'Go to documentation',
    route: '/docs'
  },
  {
    type: 'link',
    text: 'GitHub',
    href: 'https://github.com',
    ariaLabel: 'Visit repository on GitHub (opens in new window)',
  },
];

export const FOOTER_SECTIONS: FooterSection[] = [
  {
    ariaLabel: 'Product links',
    title: 'Product',
    links: [
      {
        href: '/docs',
        text: 'Documentation',
        isExternal: false,
      },
      {
        href: 'https://github.com',
        text: 'GitHub',
        isExternal: true,
      },
      {
        href: 'https://www.npmjs.com',
        text: 'NPM',
        isExternal: true,
      },
    ],
  },
  {
    ariaLabel: 'Legal links',
    title: 'Legal',
    links: [
      {
        href: '#',
        text: 'License',
        isExternal: false,
      },
      {
        href: '#',
        text: 'Code of Conduct',
        isExternal: false,
      },
    ],
  },
];

export const APP_NAME = 'fuego';
export const APP_TAGLINE = 'Angular Libraries';
export const APP_DESCRIPTION = 'A modular set of high-performance Angular libraries for modern development';
