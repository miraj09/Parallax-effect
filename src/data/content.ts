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
  tab: 'appetizers' | 'main' | 'dessert';
};

export const site = {
  name: 'luscious',
  nav: ['Dumplings', 'Recipes', 'Food Menu', 'Order Now'],
};

export const hero = {
  line1: 'Take a taste',
  line2: 'Come join us.',
  bold: 'Life is so endlessly delicious.',
  paragraph:
    'Dumpling is a broad classification for a dish that consists of pieces of dough made from a variety of starch sources wrapped around a filling, or of dough with no filling.',
  button: 'Explore Now',
  bowlImage: '/images/momos.png',
  bowlAlt: 'A wooden plate of steamed momos with chili dipping sauce',
};

export const menu = {
  heading: "What's on our Plate",
  subheading: 'Please serve yourself without any hesitation',
  tabs: [
    { id: 'appetizers', label: 'Appetizers' },
    { id: 'main', label: 'Main Dish' },
    { id: 'dessert', label: 'Dessert' },
  ] as const,
  /** Shown when a tab has no dishes yet. */
  emptyTabNote:
    'Our dessert menu is on its way — for now, please enjoy the mains.',
};

/** The three plates shown under "Main Dish" are exactly the ones in the video. */
export const dishes: Dish[] = [
  {
    id: 'steamed-momos',
    name: 'Steamed Momos',
    description:
      'Delicate hand-pleated dumplings topped with fresh scallions and served on a wooden plate with house red chili sauce.',
    image: '/images/momos.png',
    tab: 'main',
  },
  {
    id: 'crispy-samosas',
    name: 'Crispy Samosas',
    description:
      'Golden flaky pastry triangles filled with spiced vegetables, garnished with herbs and served alongside cool herb yogurt dip.',
    image: '/images/samosas.png',
    tab: 'main',
  },
  {
    id: 'spring-rolls',
    name: 'Spring Rolls',
    description:
      'Crunchy golden-fried spring rolls tossed with fresh cilantro and paired with tangy sweet chili dipping sauce.',
    image: '/images/spring-rolls.png',
    tab: 'main',
  },
  {
    id: 'potato-wedges',
    name: 'Spiced Potato Wedges',
    description:
      'Oven-roasted seasoned potato wedges crisped to perfection with herbs and served around a creamy garlic dip.',
    image: '/images/potato-wedges.png',
    tab: 'appetizers',
  },
  {
    id: 'appetizer-momos',
    name: 'Steamed Momos',
    description:
      'Delicate hand-pleated dumplings topped with fresh scallions and served with fiery house chili sauce.',
    image: '/images/momos.png',
    tab: 'appetizers',
  },
  {
    id: 'appetizer-spring-rolls',
    name: 'Spring Rolls',
    description:
      'Crunchy golden-fried spring rolls garnished with fresh herbs and served with sweet chili sauce.',
    image: '/images/spring-rolls.png',
    tab: 'appetizers',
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
  columns: [
    {
      heading: 'Get Cooking',
      links: [
        'Easy Asian Takeout',
        'Recipe Gallery',
        'Ingredients Guide',
        'Weekly Meal Plans',
        'Penang Tour',
        'Conversion Tool',
      ],
    },
    {
      heading: 'Information',
      links: [
        'About',
        'Disclosure',
        'Privacy Policy',
        'Giveaway Rules',
        'Giveaway Winners',
        'Contact',
      ],
    },
    {
      heading: 'Follow Us',
      links: ['RSS Feeds', 'Facebook', 'Instagram', 'Pinterest'],
    },
  ],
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
