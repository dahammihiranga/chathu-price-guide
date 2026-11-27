
export interface SpecialService {
  id: string;
  name: string;
  description: string;
  image: string;
  priceLabel: string;
}

export const specialServices: SpecialService[] = [
  {
    id: "bride-to-be",
    name: "Bride-to-Be Planning",
    description:
      "A beautiful celebration filled with laughter, love and unforgettable memories before your big day.",
    image: "/images/services/bride-to-be.png",
    priceLabel: "Customized Pricing",
  },
  {
    id: "proposal",
    name: "Proposal Planning",
    description:
      "Thoughtfully designed romantic moments to make the beginning of your forever truly unforgettable.",
    image: "/images/services/proposal.png",
    priceLabel: "Customized Pricing",
  },
  {
    id: "special-events",
    name: "Special Events",
    description:
      "From gender reveals and birthday celebrations to intimate gatherings, we bring your special moments to life.",
    image: "/images/services/special-events.png",
    priceLabel: "Customized Pricing",
  },
  {
    id: "preshoot",
    name: "Pre-shoot Planning",
    description:
      "Beautifully organized pre-wedding experiences that capture your love story in the most meaningful way.",
    image: "/images/services/preshoot.png",
    priceLabel: "Customized Pricing",
  },
];
