// ALL site content lives here. The admin panel (next step) will edit this data, so no code changes are needed later.
const p = (n, w = 800, h = 1000) => `https://picsum.photos/seed/n17-${n}/${w}/${h}`;
const ig = "https://www.instagram.com/n17weddingstories/";
export const content = {
  hero: { photos: ["https://lh3.googleusercontent.com/aida/ALJJyrBLh4jWuBPT3LFHd44KGz8hSTqQ0rsVKSzbVbgjK5BzT5i5gnTJN5fYGAac781d4RcgSvq2nTbpGPtaqwmjCw8qZ17uc5D_FyCRVyGcdZD7RbIJmi1QdqFzN2g8RdBUU8U4HTO9UtoFP6uIndSEf5rXZUiz0l5_-qFaBe7XG-9F_2pGbxZoo_O4LFL8PrR_Mj2oSKPMSQT1ZlamJkKZdFfjWDIg7HjZdwgfdIDfaFR4v7ACN0bgn66zSm2a", "https://lh3.googleusercontent.com/aida/ALJJyrBKX8H1e3G80lRe3kZAS5Y89ee5C2yyqn0OrWRKYDdPOsrV60T28QmIs4T_cW2U6D4wR2XAVNKKuIyvq68JdJAnvogGPrJepBOG4QLP7z2JUMJNc3WUSmqXzRbMr1gZCUIBU3s8krSul36d8RjjkL3ffu3kf3mEIybntn-6KmaDrfWDP8cDYPK_M1qvw8d3kV1_ZTEBvQ3OdZoGs6FZ5El-mRgegDyzsuGpWVTOxOUi8h4BVlQiwjT78auwqCAb6mBDpwj7", "https://lh3.googleusercontent.com/aida/ALJJyrCk23cX-xHy249fRYHL-r-oVAEmQQdFQvEyRpwSwcwTclOnGfqhuT1LMxUX8PXMCnLZHEZRwODy6yk6Ar6hZfcApx1EqGgGAwRS6CCklSO-PnxsOphAv4Cus6WzTJHhGMZI65rNjeFxoe1LpGgKWJUsUBw4GnbbTeuuoyhpY4eCsABZ1vzu2Q_WYh7A8OiCeYW8g2cqJ7MIVXJljia1POL6SgNLdYVM6mqBqbak8S34NMuUkoIdAyBRVjbOBg"],
    // Optional portrait versions for phones, e.g. "/images/hero/hero-1-m.jpg" (empty = use the main photo).
    mobile: [],
    // Focal point per photo: [desktop, mobile] as "x% y%". Tweak these to keep the couple in view.
    focus: [["50% 50%", "50% 20%"], ["50% 50%", "50% 50%"], ["50% 50%", "50% 40%"]], title: "Sacred Threads of Light & Time", cta: "Begin the story" },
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

export const site = { name: "N17 Wedding Stories", url: process.env.NEXT_PUBLIC_SITE_URL || "https://n17weddingstories-next-75zb.vercel.app" };
content.nav = [["Portfolio", "/portfolio"], ["About Us", "/about"], ["Stories", "/stories"]];
const album = (s, n) => Array.from({ length: n }, (_, i) => ({ src: p(s * 10 + i, i % 3 ? 900 : 800, i % 3 ? 700 : 1100) }));
// Sample collections: replace with real albums (the admin will manage these).
content.portfolio = [
  { title: "Aparna & Siddharth", place: "Alleppey", cover: p(4), photos: album(2, 7) },
  { title: "Anjali & Dev", place: "Kumarakom", cover: p(6, 900, 900), photos: album(3, 7) },
  { title: "Meera & Karthik", place: "Fort Kochi", cover: p(7), photos: album(4, 7) },
];
// Starter copy: rewrite in your own voice.
content.about = {
  title: "About us",
  photo: p(21), caption: "N17 at work",
  lines: [
    "We don't pose moments. We wait for them.",
    "N17 Wedding Stories tells wedding days the way they are felt: the breath before the vows, a grandmother's blessing, a laugh nobody planned.",
    "Our pictures are unhurried and honest. Natural light, quiet frames, and people being exactly who they are.",
    "Every wedding becomes a set of photographs and a small film your family will return to for years.",
  ],
};
content.storiesList = [{
  title: "Aparna & Siddharth", place: "Alleppey",
  intro: "A morning on the backwaters, and a promise made before the sun was fully up.",
  blocks: [
    { src: p(31), label: "The preparations", text: "Silk laid out, jasmine strung by hand, and a quiet house waking up." },
    { src: p(32, 900, 700), label: "A candid moment", text: "Somebody said something funny. This is the look that followed." },
    { src: p(33), label: "The ritual", text: "The lamp, the blessings, and the hush that fell over everyone." },
  ],
  closing: "By evening the water was gold, and neither of them wanted to leave.",
}];
