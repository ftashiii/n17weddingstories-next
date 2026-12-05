const f = (px, floor) => `clamp(${floor}px, ${(px / 10.24).toFixed(2)}vw, ${px}px)`;
module.exports = {
  content: ["./pages/**/*.js", "./components/**/*.js", "./lib/**/*.js"],
  theme: {
    screens: { sm: "0px", md: "0px", lg: "0px", nv: "768px", xl: "1280px", "2xl": "1536px" },
    extend: {
      colors: {
        primary: "#6B521F", "primary-container": "#856A35", surface: "#FFF8F3", "on-surface": "#201B12",
        "on-surface-variant": "#4D463A", "outline-variant": "#D0C5B5", "surface-container-lowest": "#FFFFFF",
        "surface-container-low": "#FEF2E2", "surface-container": "#F8ECDD", "kasavu-gold": "#C0A971",
        "kasavu-pale": "#DDC489", "kasavu-mist": "#FFEFCF", "ivory-linen": "#FAF6ED",
      },
      borderRadius: { xs: "2px" },
      spacing: { "gutter-xs": f(4, 2), "gutter-sm": f(8, 3), "gutter-md": f(16, 6), "gutter-lg": f(24, 9), "gutter-xl": f(32, 12), "section-sm": f(64, 24), section: f(96, 36), "section-lg": f(128, 48), "page-margin": f(48, 16) },
      fontFamily: { display: ['"Playfair Display"', '"Noto Serif Malayalam"', "serif"], headline: ['"Playfair Display"', '"Noto Serif Malayalam"', "serif"], title: ['"Playfair Display"', '"Noto Serif Malayalam"', "serif"], body: ["Raleway", '"Noto Sans Malayalam"', "sans-serif"], label: ["Raleway", '"Noto Sans Malayalam"', "sans-serif"], mono: ['"Red Hat Mono"', "monospace"] },
      fontSize: {
        "display-lg": [f(64, 30), { lineHeight: "1.125", letterSpacing: "-0.5px", fontWeight: "500" }],
        "display-lg-mobile": ["32px", { lineHeight: "38px", letterSpacing: "-0.25px", fontWeight: "500" }],
        "headline-lg": [f(36, 20), { lineHeight: "1.2222", letterSpacing: "0px", fontWeight: "400" }],
        "headline-lg-mobile": ["24px", { lineHeight: "32px", letterSpacing: "0px", fontWeight: "400" }],
        "headline-md": [f(28, 17), { lineHeight: "1.2857", letterSpacing: "0px", fontWeight: "400" }],
        "title-lg": [f(22, 15), { lineHeight: "1.3636", letterSpacing: "0px", fontWeight: "500" }],
        "title-md": [f(18, 13), { lineHeight: "1.4444", letterSpacing: "0.2px", fontWeight: "500" }],
        "body-lg": [f(16, 13), { lineHeight: "1.75", letterSpacing: "0.2px", fontWeight: "400" }],
        "body-md": [f(14, 12), { lineHeight: "1.7143", letterSpacing: "0.25px", fontWeight: "400" }],
        "label-lg": [f(13, 11), { lineHeight: "1.3846", letterSpacing: "1.5px", fontWeight: "500" }],
        "label-sm": [f(12, 11), { lineHeight: "1.3333", letterSpacing: "1.2px", fontWeight: "500" }],
        "mono-sm": [f(12, 11), { lineHeight: "1.3333", letterSpacing: "0.5px", fontWeight: "400" }],
      },
      transitionDuration: { "state-change": "200ms", "image-zoom": "600ms" },
      transitionTimingFunction: { "image-zoom": "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
};
