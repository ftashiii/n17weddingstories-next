// ALL site content lives here. The admin panel (next step) will edit this data, so no code changes are needed later.
const p = (n, w = 800, h = 1000) => `https://picsum.photos/seed/n17-${n}/${w}/${h}`;
const ig = "https://www.instagram.com/n17weddingstories/";
export const content = {
  hero: { photos: ["https://lh3.googleusercontent.com/aida/ALJJyrBLh4jWuBPT3LFHd44KGz8hSTqQ0rsVKSzbVbgjK5BzT5i5gnTJN5fYGAac781d4RcgSvq2nTbpGPtaqwmjCw8qZ17uc5D_FyCRVyGcdZD7RbIJmi1QdqFzN2g8RdBUU8U4HTO9UtoFP6uIndSEf5rXZUiz0l5_-qFaBe7XG-9F_2pGbxZoo_O4LFL8PrR_Mj2oSKPMSQT1ZlamJkKZdFfjWDIg7HjZdwgfdIDfaFR4v7ACN0bgn66zSm2a", "https://lh3.googleusercontent.com/aida/ALJJyrBKX8H1e3G80lRe3kZAS5Y89ee5C2yyqn0OrWRKYDdPOsrV60T28QmIs4T_cW2U6D4wR2XAVNKKuIyvq68JdJAnvogGPrJepBOG4QLP7z2JUMJNc3WUSmqXzRbMr1gZCUIBU3s8krSul36d8RjjkL3ffu3kf3mEIybntn-6KmaDrfWDP8cDYPK_M1qvw8d3kV1_ZTEBvQ3OdZoGs6FZ5El-mRgegDyzsuGpWVTOxOUi8h4BVlQiwjT78auwqCAb6mBDpwj7", "https://lh3.googleusercontent.com/aida/ALJJyrCk23cX-xHy249fRYHL-r-oVAEmQQdFQvEyRpwSwcwTclOnGfqhuT1LMxUX8PXMCnLZHEZRwODy6yk6Ar6hZfcApx1EqGgGAwRS6CCklSO-PnxsOphAv4Cus6WzTJHhGMZI65rNjeFxoe1LpGgKWJUsUBw4GnbbTeuuoyhpY4eCsABZ1vzu2Q_WYh7A8OiCeYW8g2cqJ7MIVXJljia1POL6SgNLdYVM6mqBqbak8S34NMuUkoIdAyBRVjbOBg"],
    // Optional portrait versions for phones, e.g. "/images/hero/hero-1-m.jpg" (empty = use the main photo).
    mobile: [],
    // Fog density over the bottom of the hero: 0 = none, 1 = strong.
    fog: 0.4,
    // One description per hero photo (read by Google and screen readers; not shown on the page).
    alts: ["Kerala bride and groom in ivory and kasavu-gold wedding attire walking through a sunlit courtyard", "Bride and groom aboard a traditional wooden kettuvallam on the Alleppey backwaters", "Bride and groom walking beneath palm trees in Wayanad morning mist"],
    // Focal point per photo: [desktop, mobile] as "x% y%". Tweak these to keep the couple in view.
    focus: [["50% 0%", "50% 20%"], ["50% 50%", "50% 50%"], ["50% 50%", "50% 40%"]], title: "Sacred Threads of Light & Time", cta: "Begin the story" },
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
  email: "stories@n17weddingstories.in",
  phone: "+91 96470 17817",
  findUs: "Find us where the stories live",
  social: [
    { name: "WhatsApp", href: "https://wa.me/919647017817" },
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

const gi = (id) => "https://lh3.googleusercontent.com/aida/" + id;
const igl = "https://www.instagram.com/n17weddingstories/";
content.home = {
  address: "17/402, Jew Town Road, Fort Kochi, Kerala 682002",
  stories: [
    { src: content.hero.photos[1], name: "Aparna & Siddharth", loc: "ALLEPPEY · GOLDEN HOUR", span: "col-span-7", ratio: "aspect-[16/10]", mt: "" },
    { src: gi("ALJJyrA1kEXrenYKiJXryTKnA1XaSM7B9e_GkRXB_9HMczG2u2WQ8GfLnd1DRbfJZCK_VedZOZv1Q_0IDfZva51jKNRWhwgn2Pbj4bqjyO02Nm2YPn5UlLK7MXOl_rt715uX2qmim4RXCUx71YidThhKQVHRnW7k--jAVQ4CroxBs4gDH1z3qFY34hryq7u6UA8wz0D0aF12qbEE4FgxpoIvF05F6a9Mdc591peQaZl4tkJpWK7QvEdAJLXTb9A4o_cn5MlGKNk"), name: "Anjali & Dev", loc: "KUMARAKOM · DAWN", span: "col-span-5", ratio: "aspect-[3/4]", mt: "mt-gutter-xl md:mt-section-sm" },
    { src: gi("ALJJyrDPOYcffQGzVjeTNK3H3zO1iQVvxDhgcY26bcvnFDSyqtMmUAsigHzPkjpSKoGD_0O4co0u7cnom_xOopCcrDOP5R1NVvAhy-uMj4CpYXW2kLTrQ4UOoY7OL4spPqxj792y6Y2q3aov0hfgmTQKU8LjEml_-plCOBFWOSvh5cVGisx-fnVtJIAu5mot3Bd325k0Oi7rjZTp1vISziEpiwqX7bzi4ZrzxIgCq1jqOrtfaRqujs1FxIYYzaQtiDQg"), name: "Meera & Karthik", loc: "FORT KOCHI · COURTYARD", span: "col-span-5", ratio: "aspect-[3/4]", mt: "" },
    { src: content.hero.photos[2], name: "Nandini & Arjun", loc: "WAYANAD · HIGHLANDS", span: "col-span-7", ratio: "aspect-[4/3]", mt: "mt-gutter-md md:mt-gutter-xl" },
  ],
  ed: {
    matted: gi("ALJJyrAYhaDEi068EIGaY-9mmtED0CdSM01t5O009GEmO2qAoeIDqr8jQNoquocLF6A9bj1EFJsXEay7ZP0ilH-vgvlZiIicWSGbfWxarmHPnWWtA2dhtqldCuRIkb9SPWUIvIBeZCZTSV-jVr4OX5Qepff4QqX7H0-4oOBYt0eLp-w99qLknqWVdPfpmHBS03viQzWpYSKFolMUprfGfeZoxBxAeGhk6UzlaPsqeTzvV4OFIz1uzuRl7FDZ7rwKOOuAtxWrErB6"),
    polaroid: gi("ALJJyrCTFvweGNENNXDUE7JrQijN4zTpYAUk_D5hFXgZJmhDEOSf_4EWQiJOIf8yY8mHUMx2DZ3zskintQOb-UVflIj-pLZ8efN9PBpj4_AbLJqByokdEMe8WvRdbOXuHL1x2RjOsRkYFCLihSsR2acFjWr_bUP-Artty2Q_JYKf2EbO6g_3C35NYuyBc_qKMxB12Iq8QS5kW9zltU7MXEqdw_CQj7QIVXrNOdXhCmMAe5nTNugy9kz9Ko68v6nWc8xcIw"),
    film: gi("ALJJyrAXel2gnqEqn55nQLgq6dhSLwwESmIUXlznZ5BqyN83ESGnA5CRYVxHUnL8xYeo3z9l41BQNyBjdde1Q8sjLXedIOJWHYJhD79M7KzIQFmm0bgDPTNUsX_BIdsYuVAMg0oTJ_131dpDNseoZeTN00aKMI7a0Hm3stTd6jS5-p4RXKDtRjdHvoGm-t1I_ltwymreaboIEJ5dR01tFjvGcrc4wjoq2XotZIrx5snEMlGDcz8NhCvMm6DaUQ"),
    curate: gi("ALJJyrAHmYTa1vDz05zTd6y9DOVAN5Q2HETn8L1iD5Ik2w5dcjN6t8NeS-n_SVb0PhQ7XjOp1UWDcy0E03a2h5DxkHzMwQFy9OOdYgvIpF1ScrKityMohHXfAe8YxrE_DXVmiQPOhQ4zTmgW1Bo5aKI83ItOTlUOuHV_hMAB-wFfJ2vnb9vUG7Uip9FVO7HSTjB-uCHEwXUTRUXh2j3qaoxo4U4QVeWtZ2Ohe7EoyEXjPUGqm2P5MyA06bFQDg"),
  },
  // clip: optional 2 second muted preview video for each reel; link: the exact Instagram reel URL.
  reels: [
    { title: "Kochi Dawn", t: "00:28", clip: "", link: igl, src: gi("ALJJyrAxmTQ1jC2VmqLHlZJTYFv7244Mg3AS2A3OVnVejUC3LijopdkNzXOt_HRoORrqC4FI8Vg3IMCHKcbU0J8T9MTzSESFlnjFnBwTuJMT86w_teZLGh2yhi-UC2azx1A46sP4sLRjS3FVBLDmBQo5X0ug4JXvPfYbNtCTb_ktQR8mhjl_fJAer3oyVSahNHNrtD-xct_em_TtsjACC_qLjEUmo0WpUY57bhVls6j9sOcm9sxefJATqUVfMg") },
    { title: "Vembanad Drift", t: "00:34", clip: "", link: igl, src: gi("ALJJyrDP_YkkfMowrPLdWxHzvyjqsNhpVKqCamGgpttMjMeh3cfoBZjhSXa06D6eksQB4a84bvDuyKuCDdlzcN0ddkuZO_uyLZR-PgJllPUz_seN7Ej65ibSM-p18hC87pZ5BRsAQSdoJNzJKQY8NmsErehW11DtN7dSs49aRRMeDMHRqhW8EHGhBzWkby3Xsx-4dab029sETWfH9QcJnO2CoofVCDkdfyoBjDNRbHTekNbOJb5od6tb2QR9QN9tFh4") },
    { title: "Jasmine & Gold", t: "00:22", clip: "", link: igl, src: gi("ALJJyrAWfcNoQ7fvGb3pPUdNeMR4z0vEuP8iecjPylTUl_8AV24ncq7qQyrBv33sf853wAO9gZQOPJSJdqrWiYX6MVVcBT3OxxvER-yxth0GjbvidVpgQ5SihOclHVdpI3bQgXUBomchpc646DkWc24Rm8aqB6Nx3qoXNUJf61YqpCFOY_bhz0Vo0njTFyQTSb8GK0ZnxQSb8gjC1rJAnssBDVXWgrGisXPjUmz0Z3judlHt0EWMBvmunVEENpCWZv8") },
    { title: "Monsoon Vows", t: "00:31", clip: "", link: igl, src: gi("ALJJyrC-pF4IGBHTwiTXzcurjf2E1OjiimhNJ7Pk7kpMRMzkV2OzvBrU_AnyIItsOYtJb98q7u8jGv9vY0RoDhVAfqR1aNuagnD_QjFH43Tm6RxS9x8W1s2-XMNKpoO898adTYffAXIWc81xCZZ8oYESinafS9kqqPvEFWU86rWffWGcRg3-gMC46FsTMpxpnjBav7C7te_xw4jl3grFnGpBzKiJ1PmX4ac3qOW9VKkDqGURhV-8E1oBiYKklLwS") },
  ],
};

content.seo = { title: "N17 Wedding Stories | Cinematic Wedding Photography", description: "N17 Wedding Stories captures weddings through cinematic photography and heartfelt storytelling, preserving genuine emotions and timeless memories." };

// Video tab (between the gallery and the quote strip): a short muted loop. Only the first "max" seconds play.
content.home.video = { src: "", poster: "", max: 10 };

// Text and style changes made in the visual editor (empty means the design is exactly as built).
content.ov = { text: {}, style: {}, pos: {} };
