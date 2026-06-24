// Shared Clerk appearance tuned to the warm loubia palette.
// Kept as a plain object so it slots into Clerk's `appearance` prop structurally.
export const clerkAppearance = {
  variables: {
    colorPrimary: "#c24a1e",
    colorPrimaryHover: "#a23a12",
    colorText: "#2b1d14",
    colorTextSecondary: "#6b5141",
    colorBackground: "#ffffff",
    colorInputBackground: "#faf5ea",
    colorInputText: "#2b1d14",
    colorNeutral: "#ede0c8",
    borderRadius: "0.85rem",
    fontFamily: "var(--font-geist), ui-sans-serif, system-ui, sans-serif",
    fontSize: "15px",
  },
  elements: {
    rootBox: "w-full",
    card: "bg-white shadow-xl shadow-espresso/5 border border-parchment/70 rounded-2xl",
    headerTitle: "font-display text-2xl text-espresso",
    headerSubtitle: "text-mocha",
    socialButtonsBlockButton:
      "border border-parchment bg-cream hover:bg-sand text-espresso rounded-xl",
    socialButtonsBlockButtonText: "text-espresso font-medium",
    formButtonPrimary:
      "bg-terracotta hover:bg-ember text-cream rounded-xl font-semibold tracking-wide",
    formFieldInput:
      "bg-cream border border-parchment rounded-xl text-espresso focus:border-terracotta",
    formFieldLabel: "text-bark font-medium",
    footerActionLink: "text-terracotta hover:text-ember font-medium",
    identityPreview: "bg-cream border border-parchment rounded-xl",
  },
};
