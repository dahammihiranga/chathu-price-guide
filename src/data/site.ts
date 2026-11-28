
export const siteConfig = {
  name: "Chathu Wedding Planners",

  tagline: "Your Dream Wedding, Our Responsibility.",

  phone: "+94 76 260 6777",

  whatsappNumber: "94762606777",

  website: "https://chathuweddingplanners.com/",

  social: {
    facebook: "https://www.facebook.com/chathuweddingplanners/",
    instagram: "https://www.instagram.com/chathu_wedding_planners/",
    tiktok: "https://www.tiktok.com/@chathu_wedding_planners",
  },
};

export function getWhatsAppUrl(message?: string) {
  const baseUrl =
    `https://wa.me/${siteConfig.whatsappNumber}`;

  return message
    ? `${baseUrl}?text=${encodeURIComponent(message)}`
    : baseUrl;
}
