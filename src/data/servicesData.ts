export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  features: string[];
  capabilities: string[];
  image: string;
  ctaText: string;
  ctaLink: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'books-publishing',
    number: '01',
    title: 'Books & Publishing Collections',
    subtitle: 'Comprehensive sourcing of international literary classics, scholarly works, and contemporary titles.',
    description: 'We partner directly with over twenty leading international and national publishing houses—including Penguin Random House, Oxford University Press, HarperCollins, and Bloomsbury—to deliver verified first editions, library clothbound volumes, and specialized academic monographs.',
    iconName: 'BookOpen',
    features: [
      'Direct publisher wholesale & retail access',
      'Specialized rare & imported book procurement',
      'Curated reading lists for personal and institutional libraries',
      'Authentic authorized print editions with guaranteed ISBN verification'
    ],
    capabilities: ['Academic Monographs', 'Bestselling Trade Fiction', 'Critical Commentaries', 'Collector Bindings'],
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1000&auto=format&fit=crop',
    ctaText: 'Explore Books Collection',
    ctaLink: '/category/books'
  },
  {
    id: 'academic-educational',
    number: '02',
    title: 'Academic & Educational Resources',
    subtitle: 'Diagnostic study guides, board-approved question banks, and curriculum-aligned test materials.',
    description: 'Empowering students and competitive examinees with gold-standard practice material from NCERT, Arihant, Oswaal, MTG, and Pearson. Our educational division supplies complete syllabus-aligned resources for primary, secondary, and higher secondary institutions.',
    iconName: 'GraduationCap',
    features: [
      '10-year topic-wise solved paper archives',
      'Comprehensive Olympiad & competitive entrance prep kits',
      'Curriculum-mapped reference guides across all boards',
      'Teacher resource manuals & structured assessment blueprints'
    ],
    capabilities: ['CBSE / ICSE / IGCSE Alignment', 'Engineering & Medical Prep', 'Diagnostic Workbooks', 'Visual Educational Charts'],
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1000&auto=format&fit=crop',
    ctaText: 'Browse Educational Materials',
    ctaLink: '/category/educational-materials'
  },
  {
    id: 'school-stationery-solutions',
    number: '03',
    title: 'School Stationery Solutions',
    subtitle: 'Institutional supply agreements, student kits, and standardized classroom essentials.',
    description: 'From customized notebooks imprinted with school crests to pre-packaged back-to-school kits containing approved geometry sets, pencils, and craft items, we streamline student provisioning for leading educational institutions.',
    iconName: 'School',
    features: [
      'Custom school notebook printing with institutional crests',
      'Grade-specific bundled stationery kits delivered in tamper-proof bags',
      'Bulk delivery scheduling coordinated with academic calendars',
      'Tiered institutional volume pricing and deferred payment facilities'
    ],
    capabilities: ['Custom Notebooks', 'Pre-Packed Grade Kits', 'Classroom Art Supplies', 'Exam-Ready Bundles'],
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000&auto=format&fit=crop',
    ctaText: 'Discover School Products',
    ctaLink: '/category/school-products'
  },
  {
    id: 'office-stationery-supplies',
    number: '04',
    title: 'Office Stationery Supplies',
    subtitle: 'Turnkey workplace stationery, executive accessories, and corporate paper solutions.',
    description: 'Supplying leading enterprises, law chambers, architectural studios, and creative agencies with archival desk pads, precision writing instruments, heavy-duty filing systems, and premium high-speed copier papers.',
    iconName: 'Briefcase',
    features: [
      'Automated monthly recurring corporate supply replenishment',
      'Centralized invoicing and multi-branch distribution',
      'Premium executive gifting sets featuring Parker, Faber-Castell, and Paperkraft',
      'Eco-certified recycled and chlorine-free corporate paper reams'
    ],
    capabilities: ['Corporate Copier Paper', 'Executive Leather Portfolios', 'Filing & Archival Units', 'Ergonomic Desk Systems'],
    image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?q=80&w=1000&auto=format&fit=crop',
    ctaText: 'Shop Office Supplies',
    ctaLink: '/category/office-supplies'
  },
  {
    id: 'art-creative-materials',
    number: '05',
    title: 'Art & Creative Materials',
    subtitle: 'Studio-grade pigments, European papers, handmade brushes, and fine printmaking supplies.',
    description: 'Serving independent fine artists, design colleges, ateliers, and passionate enthusiasts with museum-certified mediums from Winsor & Newton, Sennelier, Arches, Strathmore, and Golden.',
    iconName: 'Palette',
    features: [
      'Uncompromising pigment purity with lightfastness ratings',
      'Cylinder-moulded 100% cotton watercolor papers in varied grain textures',
      'Custom canvas stretching and heavy linen roll procurement',
      'Workshops and masterclass material sponsorship packages'
    ],
    capabilities: ['Pure Artist Watercolors', 'Heavy Body Acrylics', 'Natural Hair & Synthetic Brushes', 'Archival Toned Sketchbooks'],
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1000&auto=format&fit=crop',
    ctaText: 'Explore Fine Art Supplies',
    ctaLink: '/category/art-supplies'
  },
  {
    id: 'student-essentials',
    number: '06',
    title: 'Student Essentials & Campus Gear',
    subtitle: 'Ergonomic backpacks, insulated hydrators, bento meal boxes, and durable campus gear.',
    description: 'Engineered specifically for student physical well-being. We curate spine-safe ergonomic bags from Wildcraft and Skybags, alongside BPA-free insulated stainless steel bottles and food-grade lunchware from Milton and Borosil.',
    iconName: 'Backpack',
    features: [
      'Orthopedically tested back support and airflow padding',
      'Double-wall vacuum insulation maintaining safe temperatures for 12+ hours',
      '100% non-toxic, lead-free and phthalate-free food containers',
      'High-visibility reflective trims for evening commutes'
    ],
    capabilities: ['Ergonomic Campus Bags', 'Thermal Lunch Tiffins', 'Stainless Flasks', 'Reinforced Pencil Boxes'],
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop',
    ctaText: 'View Campus Essentials',
    ctaLink: '/category/school-products'
  },
  {
    id: 'bulk-institutional-enquiry',
    number: '07',
    title: 'Bulk & Institutional Enquiry',
    subtitle: 'Bespoke procurement advisory for universities, libraries, corporate houses, and public institutions.',
    description: 'Our specialized institutional division handles large-volume orders with dedicated account managers, custom bidding solutions, logistics tracking, and customized consolidated packaging.',
    iconName: 'Building2',
    features: [
      'Dedicated institutional relationship managers',
      'Custom formal quotation generation within 24 business hours',
      'Direct port and factory dispatch for large freight orders',
      'Flexible credit terms for accredited educational and governmental bodies'
    ],
    capabilities: ['Library Sourcing Contracts', 'Corporate Annual Contracts', 'School Board Procurements', 'Government Tenders'],
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1000&auto=format&fit=crop',
    ctaText: 'Submit Bulk Enquiry',
    ctaLink: '/contact'
  },
  {
    id: 'curated-learning-collections',
    number: '08',
    title: 'Curated Learning Collections',
    subtitle: 'Thematic book and stationery boxes designed by literary critics, scientists, and educators.',
    description: 'Hand-assembled subscription and gifting suites curated around intellectual themes: The Young Scientist STEM Box, The Classical Humanities Suite, The Executive Journal Sanctuary, and The Master Watercolorist Studio Kit.',
    iconName: 'Sparkles',
    features: [
      'Quarterly curated thematic releases with collector booklets',
      'Exclusive bespoke packaging with debossed wax seal certificates',
      'Hand-selected pairings of texts, dedicated notebooks, and writing tools',
      'Ideal for academic milestones, corporate onboarding, and holiday gifting'
    ],
    capabilities: ['STEM Explorer Kits', 'Philosophy & Literature Boxes', 'Executive Scribing Suites', 'Artist Palette Collections'],
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1000&auto=format&fit=crop',
    ctaText: 'Explore Collections',
    ctaLink: '/explore'
  },
  {
    id: 'customer-support-assistance',
    number: '09',
    title: 'Customer Support & Shopping Assistance',
    subtitle: 'Passionate bibliophiles and stationery specialists ready to assist your exact selection.',
    description: 'Say goodbye to impersonal automated bots. Our support desk connects you with knowledgeable curators who can locate out-of-print titles, advise on fountain pen nib sizes, or verify paper tooth for printmaking.',
    iconName: 'Headphones',
    features: [
      'Omnichannel advisory via live web chat, phone, and email',
      'Personalized reading recommendations based on your favorite authors',
      'Proactive shipment tracking with protective damage-free guarantees',
      'Hassle-free 14-day replacement policy on all verified goods'
    ],
    capabilities: ['Bibliographic Advisory', 'Technical Paper Advice', 'Order Concierge', 'Damage-Free Guarantee'],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop',
    ctaText: 'Contact Our Specialists',
    ctaLink: '/contact'
  },
  {
    id: 'services-final-cta',
    number: '10',
    title: 'Partner with RK Books & Stationery',
    subtitle: 'Elevate your classroom, corporate workspace, personal studio, or private library.',
    description: 'Whether you require an individual masterpiece or an enterprise-scale supply agreement, experience the distinction of genuine editorial curation and reliable international fulfillment.',
    iconName: 'ArrowRightCircle',
    features: [
      'Immediate access to 5,000+ catalog items',
      'Over 100 verified global publishing and stationery brands',
      'Transparent pricing and prompt dispatches'
    ],
    capabilities: ['Retail Orders', 'Corporate Accounts', 'Institutional Tenders', 'Custom Sourcing'],
    image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=1000&auto=format&fit=crop',
    ctaText: 'Start Exploring Now',
    ctaLink: '/explore'
  }
];
