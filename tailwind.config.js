module.exports = {
  content: ["./pages/**/*.js", "./components/**/*.js", "./lib/**/*.js"],
  theme: {
    extend: {
      colors: {
        primary: "#6B521F", "primary-container": "#856A35", surface: "#FFF8F3", "on-surface": "#201B12",
        "on-surface-variant": "#4D463A", "outline-variant": "#D0C5B5", "surface-container-lowest": "#FFFFFF",
        "surface-container-low": "#FEF2E2", "surface-container": "#F8ECDD", "kasavu-gold": "#C0A971",
        "kasavu-pale": "#DDC489", "kasavu-mist": "#FFEFCF", "ivory-linen": "#FAF6ED",
      },
      borderRadius: { xs: "2px" },
      spacing: { "gutter-xs": "4px", "gutter-sm": "8px", "gutter-md": "16px", "gutter-lg": "24px", "gutter-xl": "32px", "section-sm": "64px", section: "96px", "section-lg": "128px", "page-margin": "48px" },
      fontFamily: { display: ['"Playfair Display"', "serif"], headline: ['"Playfair Display"', "serif"], title: ['"Playfair Display"', "serif"], body: ["Raleway", "sans-serif"], label: ["Raleway", "sans-serif"], mono: ['"Red Hat Mono"', "monospace"] },
      fontSize: {
        "display-lg": ["64px", { lineHeight: "72px", letterSpacing: "-0.5px", fontWeight: "500" }],
        "display-lg-mobile": ["32px", { lineHeight: "38px", letterSpacing: "-0.25px", fontWeight: "500" }],
        "headline-lg": ["36px", { lineHeight: "44px", letterSpacing: "0px", fontWeight: "400" }],
        "headline-lg-mobile": ["24px", { lineHeight: "32px", letterSpacing: "0px", fontWeight: "400" }],
        "headline-md": ["28px", { lineHeight: "36px", letterSpacing: "0px", fontWeight: "400" }],
        "title-lg": ["22px", { lineHeight: "30px", letterSpacing: "0px", fontWeight: "500" }],
        "title-md": ["18px", { lineHeight: "26px", letterSpacing: "0.2px", fontWeight: "500" }],
        "body-lg": ["16px", { lineHeight: "28px", letterSpacing: "0.2px", fontWeight: "400" }],
        "body-md": ["14px", { lineHeight: "24px", letterSpacing: "0.25px", fontWeight: "400" }],
        "label-lg": ["13px", { lineHeight: "18px", letterSpacing: "1.5px", fontWeight: "500" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "1.2px", fontWeight: "500" }],
        "mono-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.5px", fontWeight: "400" }],
      },
      transitionDuration: { "state-change": "200ms", "image-zoom": "600ms" },
      transitionTimingFunction: { "image-zoom": "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
};
