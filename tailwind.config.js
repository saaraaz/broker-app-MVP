/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require("nativewind/preset")],
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#08172a", // Dark backgrounds, primary text on light
        slate: "#1A2332", // Cards/modals on dark screens
        "gold-alpha": "#cda75933", // Chips/selected states
        cream: "#F8F5F2", // Light backgrounds, primary text on dark
        white: "#FFFFFF", // Pure white
        gold: "#cda759", // Primary brand accent
        muted: "#A49E8E", // Secondary text, subtle borders
        gray: "#6B7280", // Secondary text (alias for gray-500)
        blue: "#3B82F6", // Focus states, links
        red: "#EF4444", // Errors, warnings
        "gray-100": "#F3F4F6", // Very light backgrounds
        "gray-200": "#E5E7EB", // Subtle backgrounds
        "gray-300": "#D1D5DB", // Input borders
        "gray-400": "#9CA3AF", // Placeholder text
        "gray-500": "#6B7280", // Secondary text
        "gray-600": "#4B5563", // Medium dark text
        "gray-800": "#1f2937", // Dark text for hot offer tags
        green: "#25D366", // Verified tags background
        "tag-beige": "#E5D1B8", // General tags background
        black: "#000000", // Pure black, shadows
      },
      // Using system fonts to match Eivan Properties website
      fontFamily: {
        // React Native defaults to system fonts (San Francisco on iOS, Roboto on Android)
        heading: ["System"],
        body: ["System"],
      },
    },
  },
  plugins: [],
};
