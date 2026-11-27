
export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    id: 1,
    question: "How do we reserve our wedding date?",
    answer:
      "Contact our team to confirm availability for your wedding date. Once you have selected your preferred package, a booking advance is required to officially reserve your date.",
  },
  {
    id: 2,
    question:
      "Can we plan our wedding while living overseas?",
    answer:
      "Absolutely! We can arrange online planning discussions, coordinate with vendors and assist with your wedding arrangements in Sri Lanka while you are living overseas.",
  },
  {
    id: 3,
    question:
      "Are vendor charges included in the package price?",
    answer:
      "Our package prices cover wedding planning and coordination services. Decorations, photography, videography, catering, entertainment and other third-party services are charged separately.",
  },
  {
    id: 4,
    question:
      "Can we book only Wedding Day Coordination?",
    answer:
      "Yes. If you have already planned your wedding, our Wedding Day Coordination package is designed to help you enjoy your special day while our team manages the arrangements and responsibilities.",
  },
  {
    id: 5,
    question: "Is the booking advance refundable?",
    answer:
      "The booking advance is non-refundable, as your wedding date is reserved exclusively for you once the booking is confirmed.",
  },
  {
    id: 6,
    question:
      "How can we arrange an initial consultation?",
    answer:
      "Simply contact our team through WhatsApp to discuss your wedding requirements and arrange a consultation.",
  },
];
