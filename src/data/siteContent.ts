/**
 * ═══════════════════════════════════════════════════════════════
 * SITE CONTENT - BILINGUAL (Vietnamese & English)
 * ═══════════════════════════════════════════════════════════════
 * 
 * This file contains ALL text content for easy management.
 * Update this file every 6 months with new info.
 * 
 * - `config`: Shared data that doesn't change between languages
 * - `translations`: All text content in Vietnamese (vi) and English (en)
 * 
 * Last Updated: February 2026
 * ═══════════════════════════════════════════════════════════════
 */

// ─────────────────────────────────────────────────────────────────
// SHARED CONFIG (Language-independent)
// ─────────────────────────────────────────────────────────────────
export const config = {
  brandName: "Sương Mai",
  logoUrl: "/Logo Cafe Suong Mai-nobg.png",
  
  // Contact Information
  phone: "+84 123 456 789",
  zalo: "+84 123 456 789",
  email: "hello@suongmai.vn",
  
  // Business Hours (times don't need translation)
  hours: {
    open: "06:00",
    close: "18:00",
  },
  
  // Address
  address: {
    street: "497 Phan Đình Phùng",
    district: "Xuân Hương - Đà Lạt",
    city: "Lâm Đồng",
    country: "Việt Nam",
  },
  
  // External Links
  links: {
    googleMaps: "https://maps.app.goo.gl/VWMQhDG3k5oWGSQh7",
    facebook: "https://facebook.com/your-cafe-page",
    // instagram: "https://instagram.com/your-cafe-handle",
    zaloChat: "https://zalo.me/your-zalo-number",
  },
  
  // Footer
  copyrightYear: "2026",
} as const;

// ─────────────────────────────────────────────────────────────────
// LANGUAGE TYPE
// ─────────────────────────────────────────────────────────────────
export type Language = "vi" | "en";

// ─────────────────────────────────────────────────────────────────
// TRANSLATIONS
// ─────────────────────────────────────────────────────────────────
export const translations = {
  // ═══════════════════════════════════════════════════════════════
  // VIETNAMESE (Default)
  // ═══════════════════════════════════════════════════════════════
  vi: {
    // Language & SEO Meta
    lang: "vi",
    langLabel: "VN",
    alternateLangLabel: "EN",
    alternateLangUrl: "/en",
    metaTitle: "Sương Mai | Cà Phê & Cung Cấp Sỉ",
    metaDescription: "Sương Mai - Hương vị hiện đại, ký ức hoài cổ. Thưởng thức cà phê thủ công tại quán hoặc hợp tác cung cấp hạt cà phê chất lượng cho doanh nghiệp của bạn.",
    
    // Navigation
    nav: {
      home: "Trang chủ",
      cafe: "Cà phê",
      wholesale: "Cung cấp sỉ",
      contact: "Liên hệ",
      findUs: "Tìm Chúng Tôi",
    },
    
    // Hero Section
    hero: {
      tagline: "Nơi mỗi tách cà phê kể một câu chuyện",
      headline: "Hương vị hiện đại,\nKý ức Sương Mai",
      subheadline: "Thưởng thức cà phê thủ công tại không gian hoài cổ hoặc hợp tác cung cấp hạt cà phê chất lượng.",
      cafeLabel: "Không gian cà phê",
      cafeSubtext: "Hiện đại mà hoài cổ",
      wholesaleLabel: "Cung cấp sỉ",
      wholesaleSubtext: "Hạt cà phê chất lượng cao",
      exploreBtn: "Khám phá",
      learnMoreBtn: "Tìm hiểu thêm",
    },
    
    // Café Section
    cafe: {
      eyebrow: "Trải Nghiệm",
      title: "Không gian hoài cổ\ngiữa lòng thành phố",
      description: `Bước vào Sương Mai, bạn sẽ cảm nhận được sự giao thoa giữa thiết kế hiện đại và hơi ấm hoài niệm.

Quán cà phê của chúng tôi là nơi trú ẩn dành cho những người yêu cà phê, nơi hương thơm của những hạt cà phê rang mới hòa quyện với những cuộc trò chuyện ý nghĩa.

Mỗi góc nhỏ đều kể một câu chuyện, mỗi tách cà phê là một khoảnh khắc đáng trân trọng.`,
      features: [
        "Cà phê thủ công pha chế mỗi ngày",
        "Không gian ấm áp, thân thiện",
        "Thiết kế hiện đại, tâm hồn hoài cổ",
      ],
      findUsBtn: "Tìm chúng tôi trên Google Maps",
      followBtn: "Theo dõi Facebook",
      imagePlaceholder: "Hình ảnh quán cà phê",
    },
    
    // Wholesale Section
    wholesale: {
      eyebrow: "Cung cấp sỉ",
      title: "Nguồn cung hạt cà phê\nchất lượng cao",
      description: `Hợp tác cùng Sương Mai để có nguồn hạt cà phê chất lượng cao từ những vùng cao nguyên tốt nhất Việt Nam.

Chúng tôi làm việc trực tiếp với nông dân địa phương để mang đến cho bạn những hạt cà phê đơn vùng với hương vị đặc trưng — lý tưởng cho quán cà phê, nhà hàng và cửa hàng bán lẻ cao cấp.`,
      features: [
        "Hợp tác trực tiếp với nông trại",
        "Cà phê đơn vùng chọn lọc",
        "Chất lượng ổn định, nguồn cung đảm bảo",
        "Giá sỉ cạnh tranh",
      ],
      ctaTitle: "Liên hệ hợp tác",
      phoneLabel: "Gọi điện",
      zaloLabel: "Chat qua Zalo",
    },
    
    // Contact Section
    contact: {
      title: "Ghé thăm chúng tôi",
      hoursTitle: "Giờ mở cửa",
      hoursValue: "Hàng ngày",
      locationTitle: "Địa chỉ",
      phoneTitle: "Liên hệ",
      mapBtn: "Mở Google Maps",
    },
    
    // Footer
    footer: {
      copyright: "Đã đăng ký bản quyền.",
    },
  },
  
  // ═══════════════════════════════════════════════════════════════
  // ENGLISH
  // ═══════════════════════════════════════════════════════════════
  en: {
    // Language & SEO Meta
    lang: "en",
    langLabel: "EN",
    alternateLangLabel: "VN",
    alternateLangUrl: "/",
    metaTitle: "Sương Mai | Café & Coffee Bean Supply",
    metaDescription: "Sương Mai - Modern taste, nostalgic memories. Experience our artisan café or partner with us for premium wholesale coffee beans.",
    
    // Navigation
    nav: {
      home: "Home",
      cafe: "Café",
      wholesale: "Wholesale",
      contact: "Contact",
      findUs: "Find Us",
    },
    
    // Hero Section
    hero: {
      tagline: "Where every cup tells a story",
      headline: "Modern Taste,\nMorning Dew Memories",
      subheadline: "Experience our artisan café or source premium beans for your business.",
      cafeLabel: "The Café Experience",
      cafeSubtext: "Modern comfort, nostalgic soul",
      wholesaleLabel: "Wholesale Supply",
      wholesaleSubtext: "Premium beans for your business",
      exploreBtn: "Explore",
      learnMoreBtn: "Learn More",
    },
    
    // Café Section
    cafe: {
      eyebrow: "The Experience",
      title: "Nostalgic space\nin the heart of the city",
      description: `Step into Sương Mai and feel the harmony between modern design and nostalgic warmth.

Our café is a sanctuary for coffee lovers — a place where the aroma of freshly roasted beans mingles with meaningful conversations.

Every corner tells a story, every cup is a moment to cherish.`,
      features: [
        "Artisan coffee crafted daily",
        "Warm, inviting atmosphere",
        "Modern design, classic soul",
      ],
      findUsBtn: "Find Us on Google Maps",
      followBtn: "Follow on Facebook",
      imagePlaceholder: "Café image placeholder",
    },
    
    // Wholesale Section
    wholesale: {
      eyebrow: "Wholesale Supply",
      title: "Quality coffee beans\nyou can trust",
      description: `Partner with Sương Mai for exceptional coffee beans sourced directly from Vietnam's finest highlands.

We work closely with local farmers to bring you single-origin beans with distinctive flavor profiles — perfect for cafés, restaurants, and specialty retailers.`,
      features: [
        "Direct farm partnerships",
        "Single-origin selection",
        "Consistent quality & supply",
        "Competitive wholesale pricing",
      ],
      ctaTitle: "Get in Touch for Wholesale",
      phoneLabel: "Call us",
      zaloLabel: "Chat on Zalo",
    },
    
    // Contact Section
    contact: {
      title: "Visit Us Today",
      hoursTitle: "Hours",
      hoursValue: "Daily",
      locationTitle: "Location",
      phoneTitle: "Contact",
      mapBtn: "Open in Google Maps",
    },
    
    // Footer
    footer: {
      copyright: "All rights reserved.",
    },
  },
} as const;

// ─────────────────────────────────────────────────────────────────
// HELPER FUNCTION
// ─────────────────────────────────────────────────────────────────
export function getContent(lang: Language) {
  return {
    ...config,
    ...translations[lang],
  };
}

export type TranslationContent = typeof translations.vi;
