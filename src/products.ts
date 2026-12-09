// The four product pages. Header nav, footer, homepage cards and "related" cards all read this list.
// Page URL is /<slug>/ (src/pages/<slug>/index.astro). Images live in public/img/products/.
export interface Product {
  slug: string;
  name: string;
  /** Short label for the header nav. */
  nav: string;
  image: string;
  imageAlt: string;
  blurb: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: 'kitchen-cabinets',
    name: 'Kitchen Cabinets',
    nav: 'Kitchen',
    image: '/img/products/kitchen-cabinets-norfolk-va-white-shaker.jpg',
    imageAlt: 'White shaker kitchen cabinets with a marble island and pendant lights',
    blurb: 'Shaker, slab, raised-panel and glass-front doors. Hydra, White and Grey in stock.',
  },
  {
    slug: 'bathroom-vanities',
    name: 'Bathroom Vanities',
    nav: 'Vanities',
    image: '/img/products/double-bathroom-vanity-norfolk-va.jpg',
    imageAlt: 'Double bathroom vanity with two sinks and round mirrors',
    blurb: 'Single and double vanities with tops, mirrors and linen towers.',
  },
  {
    slug: 'countertops',
    name: 'Countertops',
    nav: 'Countertops',
    image: '/img/products/quartz-countertops-norfolk-va.jpg',
    imageAlt: 'White quartz countertop with a brass faucet and grey cabinets',
    blurb: 'Quartz, granite and butcher block, templated after your cabinets are set.',
  },
  {
    slug: 'closets-pantries',
    name: 'Closets & Pantries',
    nav: 'Closets',
    image: '/img/products/walk-in-closet-shelving-norfolk-va.jpg',
    imageAlt: 'White walk-in closet shelving with hanging clothes',
    blurb: 'Walk-in closets, pantry walls and built-in storage, sized to the inch.',
  },
];

export const productPath = (slug: string) => `/${slug}/`;
