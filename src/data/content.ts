/**
 * ALL EDITABLE CONTENT LIVES HERE.
 * To change a product/dish later, edit this file only — no code changes needed:
 *  - change `name` or `description` to change the text on the page
 *  - change `image` to point at a different photo in `public/images/`
 *  - add a new dish object to add a plate to a tab, or remove one to take it off
 * Photos are square-cropped files in `public/images/` (just drop a new photo
 * in there and reference it by name, e.g. "/images/my-dish.jpg").
 */

export type Dish = {
  id: string;
  name: string;
  description: string;
  image: string;
  /** Which menu tab this dish belongs to. */
  tab: 'snacks';
};

export const site = {
  name: 'Nosh Bari',
  logo: '/images/logo.png',
  tagline: 'Life is so endlessly delicious.',
  facebookUrl: 'https://web.facebook.com/profile.php?id=61595770297625',
  orderButton: 'Order Now',
  nav: [
    { label: 'Snacks', href: '#menu' },
    { label: 'Contact Us', href: '#contact' },
  ],
};

export const hero = {
  line1: 'Take a taste',
  line2: 'Come join us.',
  bold: 'Life is so endlessly delicious.',
  paragraph:
    'Freshly prepared homemade snacks crafted with rich spices and served warm — from crispy potato wedges and flaky samosas to steamed momos and crunchy spring rolls.',
  button: 'Explore Now',
  bowlImage: '/images/momos.png',
  bowlAlt: 'A wooden plate of steamed momos with chili dipping sauce',
};

export const menu = {
  heading: "What's on our Plate",
  subheading: 'Please serve yourself without any hesitation',
  tabs: [{ id: 'snacks', label: 'Snacks' }] as const,
  /** Shown when a tab has no dishes yet. */
  emptyTabNote: 'More snacks are on the way soon.',
};

export const dishes: Dish[] = [
  {
    id: 'potato-wedges',
    name: 'Potato Wedges',
    description:
      'Oven-roasted seasoned potato wedges crisped to perfection with herbs and served around a creamy garlic dip.',
    image: '/images/potato-wedges.png',
    tab: 'snacks',
  },
  {
    id: 'samosa',
    name: 'Samosa',
    description:
      'Golden flaky pastry triangles filled with spiced vegetables, garnished with herbs and served alongside cool herb yogurt dip.',
    image: '/images/samosas.png',
    tab: 'snacks',
  },
  {
    id: 'steamed-momo',
    name: 'Steamed Momo',
    description:
      'Delicate hand-pleated dumplings topped with fresh scallions and served on a wooden plate with house red chili sauce.',
    image: '/images/momos.png',
    tab: 'snacks',
  },
  {
    id: 'spring-roll',
    name: 'Spring Roll',
    description:
      'Crunchy golden-fried spring rolls tossed with fresh cilantro and paired with tangy sweet chili dipping sauce.',
    image: '/images/spring-rolls.png',
    tab: 'snacks',
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'The dumplings here are the real thing — crisp on the bottom, juicy inside, and the dipping sauce is just right. I came for lunch and stayed for a second plate. This is the meal I tell everyone about when they ask where to eat.',
    name: 'Maya R.',
    avatar: '/images/avatar-1.jpg',
  },
  {
    quote:
      'I ordered the Kung Pao chicken on a cold evening and it warmed me right through — proper heat, proper peanuts, and the rice was fluffy, not sticky. It tastes like the food my grandmother used to make, and I mean that as the highest praise.',
    name: 'Daniel K.',
    avatar: '/images/avatar-2.jpg',
  },
  {
    quote:
      'Simple, honest cooking. The stirred egg with tomato is the dish I grew up with, and theirs is exactly how I remember it. The room is calm, the plates are generous, and I leave happy every single time.',
    name: 'Sofia L.',
    avatar: '/images/avatar-3.jpg',
  },
];

export const testimonialSection = {
  heading: "Let's see what others say",
  subheading: 'Please serve yourself without any hesitation',
  bowlImage: '/images/potato-wedges.png',
  bowlAlt: 'A plate of seasoned crispy potato wedges with creamy herb dip',
};

export const newsletter = {
  heading: 'Easy recipes will send to your inbox',
  subheading:
    'Get weekly updates on the newest Chinese recipes in your mailbox!',
  placeholder: 'your email address',
  button: 'subscribe',
  thanks: 'Thank you — check your inbox for a welcome recipe.',
};

export const footer = {
  contact: {
    heading: 'Contact Us',
    phone: '01748198724',
    address: 'House 46, Road: 19, Sector: 14, Uttara, Dhaka',
  },
  followUs: {
    heading: 'Follow Us',
    links: [
      {
        label: 'Facebook',
        href: 'https://web.facebook.com/profile.php?id=61595770297625',
      },
    ],
  },
};

/** Small decorative ingredient photos scattered around the sections. */
export const decor = {
  bellPepper: '/images/decor-bell-pepper.png',
  blackPepper: '/images/decor-black-pepper.png',
  chilli: '/images/decor-chilli.png',
  cilantro: '/images/decor-cilantro.png',
  cinnamonAnise: '/images/decor-cinnamon-anise.png',
  cloves: '/images/decor-cloves.png',
  lobster: '/images/decor-lobster.png',
  mint: '/images/decor-mint.png',
  peas: '/images/decor-peas.png',
  scallions: '/images/decor-scallions.png',
  shrimp: '/images/decor-shrimp.png',
  spiceMix: '/images/decor-spice-mix.png',
  wholeSpices: '/images/decor-whole-spices.png',
};
