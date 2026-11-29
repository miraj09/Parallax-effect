# luscious — Parallax Effect Website

A rebuild of the "Parralax Effect Website Design" Pinterest video
(pin 1060034831038773940, by HK Creative Tech): a clean, minimal Chinese /
dumpling restaurant site called **luscious**, with layered scroll parallax.

## Run it

```bash
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

## How the parallax works

Scroll parallax, not mouse parallax. As you scroll, every section's layers
move up at different rates, so they drift apart:

- **Big food photos move faster than the text** — the dumpling bowl rises
  through the hero and shifts up and right; the noodle bowl rises about
  twice as fast as its heading and grows slightly as its section centres.
- **Text moves at roughly the normal scroll rate.**
- **Small decorative ingredients move slower than the text** — star anise,
  chillies and basil lag behind the bowl and the headings.
- **Nothing stays fixed.** The nav scrolls away with the page, exactly like
  the video. One continuous marble/paper background runs through every
  section.
- `prefers-reduced-motion` is respected: with reduced motion on, all layers
  scroll at the normal rate.

Implemented with Framer Motion `useScroll` + `useTransform`, one scroll
tracker per section, in `src/components/Site.tsx`.

## Sections

1. **Hero** — "Take a taste / Come join us.", "Life is so endlessly
   delicious.", dumpling paragraph, orange "Explore Now" pill, big round
   dumpling bowl.
2. **Menu** — "What's on our Plate", tabs (Appetizers / Main Dish /
   Dessert), three plates per tab.
3. **Testimonials** — big noodle bowl, quote, three circular avatars
   (click one to switch the review; the active one is in colour, the
   others black-and-white).
4. **Newsletter** — "Easy recipes will send to your inbox", pill email
   field with an orange subscribe button.
5. **Footer** — Get Cooking / Information / Follow Us link columns.

## Change the products later

Edit **`src/data/content.ts` only** — no code changes needed:

- Change a dish's `name` or `description` to change the text on the page.
- Change its `image` to point at a different photo in `public/images/`.
- Add a dish object to add a plate, or delete one to remove it.
- `tab` decides which tab it appears under (`appetizers`, `main`,
  `dessert`).

To use your own photo: drop the file into `public/images/` (square crops
look best) and reference it as `"/images/your-photo.jpg"`. The same file
holds the hero text, testimonials, newsletter text and footer links.

## Notes on the rebuild

- The video's spelling errors were corrected deliberately: "receipes" →
  "recipes", "Infomation" → "Information", "hesitate" → "hesitation",
  "other says" → "others say".
- The video's testimonial quote is placeholder text about Paula Abdul and
  chocolate fudge that does not match a food site, so it was replaced with
  believable food reviews of similar length.
- The ends of the Kung Pao Chicken and Sweet Pork Chops descriptions are
  cut off in the video, so they were completed in the same tone.
- No prices, cart or ordering flow — the video shows none.

## Photo sources

All photos were collected from the public web and saved locally in
`public/images/` (nothing is hotlinked):

- Dumplings — wongnai.com
- Stirred egg (tomato & egg) — takestwoeggs.com
- Kung Pao chicken — pragasushi.pl
- Sweet & sour pork — siftandsimmer.com
- Noodle bowl — karadacollege.com
- Avatars — randomuser.me portraits
- Star anise / chillies / basil decor — medium.com, shopify CDN,
  mensjournal.com
