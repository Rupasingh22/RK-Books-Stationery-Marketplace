export interface FAQItem {
  question: string;
  answer: string;
  category: 'Orders & Shipping' | 'Products & Authenticity' | 'Bulk & Institutions' | 'Returns & Policies';
}

export const FAQS_DATA: FAQItem[] = [
  {
    category: 'Orders & Shipping',
    question: 'How do you ensure books and fine stationery arrive without damage?',
    answer: 'Every shipment from RK Books & Stationery is treated as an archival dispatch. Books are wrapped in protective buffer sleeves with heavy-gauge corner protectors to prevent spine denting. Inks and liquids are double-sealed in leakproof containment, and fragile art supplies are encased in custom shock-absorbing pulp shells.'
  },
  {
    category: 'Orders & Shipping',
    question: 'What are your estimated delivery timeframes?',
    answer: 'Standard domestic shipments are dispatched within 24 to 48 hours and arrive in 3 to 5 business days. Express metropolitan deliveries arrive within 24 to 48 hours. International dispatches are routed through DHL Express / FedEx Priority and typically arrive in 5 to 8 business days with continuous tracking.'
  },
  {
    category: 'Products & Authenticity',
    question: 'Are all books and products 100% genuine and publisher-authorized?',
    answer: 'Without exception. We maintain direct publisher and authorized manufacturer distribution agreements. Every book carries valid international ISBN registrations, and all stationery, school products, and fine art supplies are backed by manufacturer guarantees and authentic serial certifications.'
  },
  {
    category: 'Products & Authenticity',
    question: 'How do I know which watercolor paper or fountain pen nib is right for me?',
    answer: 'Our product pages contain comprehensive technical specifications, including paper grammage (gsm), cotton content, surface tooth (cold-press, hot-press, rough), ink compatibility, and nib gradings. You can also contact our bibliographic and art concierge team for personalized guidance.'
  },
  {
    category: 'Bulk & Institutions',
    question: 'How can educational institutions, schools, and colleges request bulk quotation pricing?',
    answer: 'You can submit our Bulk & Institutional Enquiry form on the Contact page, or email institutional@rkmarketplace.demo. Our dedicated institutional account managers review curriculum requirements, apply tiered institutional discounts, and provide formal stamped quotations within 24 business hours.'
  },
  {
    category: 'Bulk & Institutions',
    question: 'Can you customize student notebooks and school stationery with our institutional crest?',
    answer: 'Yes. We provide complete bespoke embossing, foil-stamping, and custom-printed covers for notebooks, registers, school bags, and examination stationery for accredited schools, universities, and corporate houses.'
  },
  {
    category: 'Returns & Policies',
    question: 'What is your returns and replacement policy?',
    answer: 'We provide a hassle-free 14-day replacement guarantee on all unused, undamaged items in their original packaging. If an item arrives damaged or defective in transit, we dispatch a replacement immediately at no additional cost.'
  },
  {
    category: 'Returns & Policies',
    question: 'Do you offer international shipping and customs clearance assistance?',
    answer: 'Yes, we ship to over 80 countries worldwide. International orders are processed with commercial invoices clearly detailing Harmonized System (HS) codes to ensure swift, compliant customs processing.'
  }
];
