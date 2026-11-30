// ALL site content lives here. The admin panel (next step) will edit this data, so no code changes are needed later.
const p = (n, w = 800, h = 1000) => `https://picsum.photos/seed/n17-${n}/${w}/${h}`;
const ig = "https://www.instagram.com/n17weddingstories/";
export const content = {
  hero: { photos: [p(1, 1800, 1100), p(2, 1800, 1100), p(3, 1800, 1100)], title: "Sacred Threads of Light & Time", cta: "Begin the story" },
  galleryTitle: "Heirloom celebrations",
  // frame: polaroid | outline | film | plain. col/row place the photo on a 12-column grid, rot tilts it.
  gallery: [
    { src: p(4), caption: "Aparna & Siddharth", frame: "polaroid", col: "1 / 6", row: "1 / 6", rot: -3 },
    { src: p(5, 1000, 700), caption: "Alleppey, golden hour", frame: "outline", col: "5 / 11", row: "3 / 7", rot: 2 },
    { src: p(6), caption: "Kumarakom, dawn", frame: "film", col: "9 / 13", row: "6 / 11", rot: -2 },
    { src: p(7, 900, 900), caption: "Fort Kochi", frame: "polaroid", col: "2 / 6", row: "6 / 11", rot: 4 },
    { src: p(8, 1000, 700), caption: "Wayanad", frame: "plain", col: "6 / 10", row: "8 / 11", rot: -1 },
  ],
  stories: [
    { text: "She laughed before the vows, and cried after them.", col: "7 / 13", row: "1 / 3" },
    { text: "The lamp stayed lit the whole night.", col: "1 / 5", row: "11 / 13" },
  ],
  video: "", // paste a YouTube embed link here, e.g. https://www.youtube.com/embed/XXXX
  quoteLeft: "Somewhere between the chaos and the quiet, we found each other.",
  symbol: "♡",
  quoteRight: "Whatever your day holds, we are here for you, every step of it.",
  reels: [
    { title: "Kochi Dawn", thumb: p(11, 540, 960), clip: "", link: ig },
    { title: "Vembanad Drift", thumb: p(12, 540, 960), clip: "", link: ig },
    { title: "Jasmine & Gold", thumb: p(13, 540, 960), clip: "", link: ig },
    { title: "Monsoon Vows", thumb: p(14, 540, 960), clip: "", link: ig },
  ],
  footerQuote: "Tell us where the light will find you.",
  email: "stories@n17weddings.in",
  phone: "+91 98470 17017",
  findUs: "Find us where the stories live",
  social: [
    { name: "WhatsApp", href: "https://wa.me/919847017017" },
    { name: "Instagram", href: ig },
    { name: "Facebook", href: "https://www.facebook.com/n17weddingstories/" },
  ],
};
