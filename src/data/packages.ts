
export interface WeddingPackage {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  price: number | null;
  currency: string;
  features: string[];
}

export const weddingPackages: WeddingPackage[] = [
  {
    id: "full-planning",
    number: "01",
    name: "Full Wedding Planning",
    subtitle: "The Complete Experience",
    description:
      "From your very first ideas to your final farewell, we thoughtfully bring every detail of your dream wedding together.",
    price: null,
    currency: "LKR",
    features: [
      "Complete wedding planning and management",
      "Wedding concept development",
      "Budget planning and management",
      "Venue selection assistance",
      "Vendor recommendations and selection",
      "Vendor communication and coordination",
      "Wedding design and styling coordination",
      "Wedding timeline preparation",
      "Planning meetings and consultations",
      "Final vendor confirmations",
      "Complete wedding day coordination",
    ],
  },
  {
    id: "partial-planning",
    number: "02",
    name: "Partial Wedding Planning",
    subtitle: "The Finishing Touches",
    description:
      "Already started planning your wedding? Let us bring the remaining pieces together for a beautifully organized celebration.",
    price: 220000,
    currency: "LKR",
    features: [
      "Review of existing wedding arrangements",
      "Identification of remaining planning requirements",
      "Assistance with remaining vendor selections",
      "Vendor communication and coordination",
      "Planning meetings and consultations",
      "Wedding timeline preparation",
      "Final vendor confirmations",
      "Wedding day coordination",
    ],
  },
  {
    id: "day-coordination",
    number: "03",
    name: "Wedding Day Coordination",
    subtitle: "Enjoy Every Moment",
    description:
      "Be fully present on the most beautiful day of your life while our team takes care of every responsibility.",
    price: 110000,
    currency: "LKR",
    features: [
      "Final week wedding planning discussion",
      "Review of wedding day arrangements",
      "Final vendor confirmations",
      "On-the-day vendor coordination",
      "Poruwa ceremony coordination",
      "Marriage registration coordination",
      "Couple and bridal party entrance coordination",
      "Cake cutting and speeches coordination",
      "First dance and special moments coordination",
      "Management of last-minute changes",
      "Complete wedding day management",
    ],
  },
];
