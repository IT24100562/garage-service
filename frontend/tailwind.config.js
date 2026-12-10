/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "#0F172A",           // Slate 900 - Deep Navy (Professional, Trust)
        "primary-dark": "#020617",    // Slate 950 - Nearly Black (Premium Depth)
        "primary-lighter": "#1E293B", // Slate 800 - Lighter Navy
        secondary: "#DC2626",         // Red 600 - Racing Red (Energy, Action)
        "secondary-light": "#EF4444", // Red 500 - Bright Red (Highlights)
        "secondary-dark": "#991B1B",  // Red 800 - Deep Red
        accent: "#F59E0B",            // Amber 500 - Performance Orange (CTAs)
        "accent-light": "#FBB041",    // Amber 400 - Bright Orange
        "accent-dark": "#D97706",     // Amber 600 - Deep Orange
        surface: "#1E293B",           // Slate 800 - Dark Surface
        "surface-light": "#334155",   // Slate 700 - Card Surface
        "surface-lighter": "#475569", // Slate 600 - Hover States
        background: "#0F172A",        // Slate 900 - Main Background
        "background-alt": "#1E293B",  // Slate 800 - Alt Background
        "on-primary": "#F8FAFC",      // Slate 50 - White Text
        "on-secondary": "#FFFFFF",    // Pure White
        "on-surface": "#F1F5F9",      // Slate 100 - Light Text
        "on-background": "#CBD5E1",   // Slate 300 - Body Text
        border: "#475569",            // Slate 600 - Borders
        "border-light": "#64748B",    // Slate 500 - Light Borders
        muted: "#94A3B8",             // Slate 400 - Muted Text
        error: "#EF4444",             // Red 500
        success: "#10B981",           // Emerald 500
      },
      fontFamily: {
        "headline": ["Manrope", "sans-serif"],
        "body": ["Inter", "sans-serif"],
      },
      borderRadius: {
        "DEFAULT": "0.125rem",
        "lg": "0.25rem",
        "xl": "0.5rem",
        "full": "0.75rem"
      },
    },
  },
  plugins: [],
}
