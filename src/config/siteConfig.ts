/**
 * ═══════════════════════════════════════════════════════════════
 * SITE CONFIGURATION
 * ═══════════════════════════════════════════════════════════════
 * 
 * Update this file every 6 months with new info.
 * All changeable content is stored here for easy editing.
 * 
 * Last Updated: February 2026
 * ═══════════════════════════════════════════════════════════════
 */

export const siteConfig = {
  // ─────────────────────────────────────────────────────────────
  // BRAND INFO
  // ─────────────────────────────────────────────────────────────
  brandName: "Sương Mai",
  tagline: "Where Every Cup Tells a Story",
  
  // ─────────────────────────────────────────────────────────────
  // CONTACT INFORMATION
  // ─────────────────────────────────────────────────────────────
  phone: "+84 123 456 789",
  zalo: "+84 123 456 789", // Zalo number (can be same as phone)
  email: "hello@suongmai.vn",
  
  // ─────────────────────────────────────────────────────────────
  // BUSINESS HOURS
  // ─────────────────────────────────────────────────────────────
  hours: {
    open: "06:00",
    close: "18:00",
    days: "Mon – Sun", // e.g., "Mon – Sat" or "Daily"
  },
  
  // ─────────────────────────────────────────────────────────────
  // LOCATION
  // ─────────────────────────────────────────────────────────────
  address: {
    street: "371 Phan Đình Phùng",
    district: "Xuân Hương - Đà Lạt Ward",
    city: "Lâm Đồng",
    country: "Việt Nam",
  },
  
  // ─────────────────────────────────────────────────────────────
  // SOCIAL & EXTERNAL LINKS
  // ─────────────────────────────────────────────────────────────
  links: {
    googleMaps: "https://maps.app.goo.gl/VWMQhDG3k5oWGSQh7",
    facebook: "https://facebook.com/your-cafe-page",
    instagram: "https://instagram.com/your-cafe-handle",
    zaloChat: "https://zalo.me/your-zalo-number", // Zalo chat link
  },
  
  // ─────────────────────────────────────────────────────────────
  // HERO SECTION CONTENT
  // ─────────────────────────────────────────────────────────────
  hero: {
    headline: "Crafted with Passion, Roasted to Perfection",
    subheadline: "Experience our artisan café or source premium beans for your business",
    cafeLabel: "The Café Experience",
    wholesaleLabel: "Wholesale Supply",
  },
  
  // ─────────────────────────────────────────────────────────────
  // CAFÉ SECTION CONTENT
  // ─────────────────────────────────────────────────────────────
  cafe: {
    title: "The Experience",
    subtitle: "Modern Comfort, Nostalgic Soul",
    description: `Step into a space where contemporary design meets timeless warmth.
    Our café is a sanctuary for coffee lovers - a place where the aroma of freshly roasted beans mingles with the soft hum of meaningful conversations.
    Every corner tells a story, every cup is a moment to cherish.`,
    features: [
      "Artisan Coffee Crafted Daily",
      "Warm, Inviting Atmosphere",
      "Modern Design, Classic Soul",
    ],
  },
  
  // ─────────────────────────────────────────────────────────────
  // WHOLESALE SECTION CONTENT
  // ─────────────────────────────────────────────────────────────
  wholesale: {
    title: "Premium Bean Supply",
    subtitle: "Quality You Can Trust, Beans You Can Taste",
    description: `Partner with us for exceptional coffee beans sourced directly from Vietnam's finest highlands.
    We work closely with local farmers to bring you single-origin beans with distinctive flavor profiles - perfect for cafés, restaurants, and specialty retailers.`,
    features: [
      "Direct Farm Partnerships",
      "Single-Origin Selection",
      "Consistent Quality & Supply",
      "Competitive Wholesale Pricing",
    ],
    ctaText: "Get in Touch for Wholesale",
  },
  
  // ─────────────────────────────────────────────────────────────
  // FOOTER CONTENT
  // ─────────────────────────────────────────────────────────────
  footer: {
    copyrightYear: "2026",
    copyrightText: "All rights reserved.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
