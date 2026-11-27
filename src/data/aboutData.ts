export interface AboutSectionData {
  number: string;
  badge: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  highlights?: string[];
  quote?: { text: string; author: string };
  image?: string;
}

export const ABOUT_SECTIONS: Record<string, AboutSectionData> = {
  aboutBrand: {
    number: '01',
    badge: 'Institutional Heritage',
    title: 'About RK Books & Stationery Marketplace',
    subtitle: 'Where centuries of publishing heritage converse with contemporary learning and artistic creation.',
    paragraphs: [
      'RK Books & Stationery Marketplace was established as a premier international platform bringing together the world’s most venerable publishing houses, master stationery craftsmen, academic pedagogues, and fine art manufacturers into a singular curated marketplace.',
      'Unlike standard commercial repositories, RK was conceived with an editorial soul. We believe that books are not mere commodities—they are gateways to human understanding. We believe that fine writing instruments, archival papers, and pure artist pigments are instruments of personal discovery and intellectual clarity.',
      'Today, we serve a global community of lifelong bibliophiles, university researchers, discerning corporate professionals, passionate students, and master artists who refuse to compromise on quality, pedigree, and craftsmanship.'
    ],
    highlights: [
      'Official curation spanning 100 distinguished global publishers and heritage makers',
      'Over 5,000 meticulously verified titles, fine stationery units, and professional creative supplies',
      'Dedicated institutional and academic sourcing networks worldwide',
      'Unwavering commitment to archival longevity, ergonomic safety, and authentic provenance'
    ],
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1200&auto=format&fit=crop'
  },
  brandStory: {
    number: '02',
    badge: 'Our Genesis',
    title: 'The Brand Story: From a Small Reading Sanctuary to a Global Marketplace',
    subtitle: 'A passionate pursuit of tactile knowledge and the preservation of intellectual craft.',
    paragraphs: [
      'Our foundation was laid with a singular conviction: that in an increasingly hurried, hyper-digitized world, the tactile encounter with a beautifully bound book, a precision-weighted fountain pen, or a clean ream of cotton paper holds profound, irrepressible power.',
      'We began with a focused collection of classical literature, academic treatises, and executive notebooks. Over decades of collaboration with revered publishing houses across London, Oxford, New York, Nuremberg, Tokyo, and New Delhi, our shelves expanded into the comprehensive international marketplace you see today.',
      'Throughout our evolution, our benchmark has remained unyielding: every volume must educate, inspire, or endure; every instrument must write with flawless precision; every pigment must resonate with living color.'
    ],
    quote: {
      text: 'To curate books and stationery is to nurture the soil from which future civilizations grow.',
      author: 'Founding Curators, RK Marketplace'
    },
    image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=1200&auto=format&fit=crop'
  },
  ourVision: {
    number: '03',
    badge: 'Our Compass',
    title: 'Our Vision: Illuminating Every Scholar, Creator & Lifelong Reader',
    subtitle: 'To be the world’s definitive destination for intellectual nourishment and creative expression.',
    paragraphs: [
      'We envision a global society where access to rigorous knowledge is seamless, where the joy of reading is rekindled across every generation, and where every creative mind has access to authentic, professional-grade materials.',
      'We aim to bridge traditional typographic wisdom with frictionless modern digital commerce, establishing a cultural touchpoint that celebrates authors, publishers, scholars, and creators worldwide.'
    ],
    highlights: [
      'Democratizing access to rare international editions and academic monographs',
      'Fostering sustainable educational ecosystems in partnership with institutions',
      'Elevating everyday workspaces through mindful, ergonomic, and aesthetic design'
    ]
  },
  ourMission: {
    number: '04',
    badge: 'Our Mandate',
    title: 'Our Mission: Uncompromising Excellence in Every Binding & Instrument',
    subtitle: 'Empowering curious minds with verified literature, pedagogical aids, and fine tools.',
    paragraphs: [
      'Our mission is to rigorously select, verify, and deliver the finest literature, academic study systems, executive workspace stationery, student school gear, and fine art mediums across the globe.',
      'We eliminate counterfeit products, substandard materials, and compromised durability. Every product in our catalogue is vetted for authentic origin, non-toxic safety compliance, and long-term functional excellence.'
    ]
  },
  ourValues: {
    number: '05',
    badge: 'Core Principles',
    title: 'Our Guiding Values',
    subtitle: 'The timeless tenets that govern every selection, partnership, and customer interaction.',
    paragraphs: [
      'Authenticity of Provenance: We work directly with licensed publishers and recognized manufacturers.',
      'Intellectual Depth: We champion books and educational materials that challenge, illuminate, and endure.',
      'Craftsmanship & Longevity: We prioritize archival cotton papers, smyth-sewn bindings, and precision metalwork.',
      'Accessibility & Inclusivity: We ensure competitive, transparent pricing for students, scholars, and schools.',
      'Environmental Responsibility: We support acid-free papers, chlorine-free bleaching, and recyclable packaging.'
    ]
  },
  productPhilosophy: {
    number: '06',
    badge: 'Design & Curation',
    title: 'Our Product Philosophy: Purpose, Pedigree, and Precision',
    subtitle: 'Why every single product in our 5,000-strong catalogue earns its place on our shelves.',
    paragraphs: [
      'At RK Books & Stationery, products are never added merely to inflate numbers. Our selection committee evaluates each item against three rigorous criteria: Pedagogical or Literary Value, Ergonomic Engineering, and Material Integrity.',
      'When you purchase a book from Penguin or Oxford University Press through RK, you receive an authorized edition with authentic typography. When you select a fountain pen or notebook from Parker or Classmate, you receive an instrument crafted for effortless, smear-free fluency.'
    ],
    image: 'https://images.unsplash.com/photo-1544717302-de2939b7ef71?q=80&w=1200&auto=format&fit=crop'
  },
  learningCreativity: {
    number: '07',
    badge: 'The Interconnection',
    title: 'Books, Learning & Creativity: The Sacred Triad',
    subtitle: 'How reading informs thought, thought drives learning, and learning culminates in art.',
    paragraphs: [
      'We view our five categories—Books, Educational Materials, Office Supplies, School Products, and Art Supplies—not as isolated departments, but as a continuous cycle of human intellectual expression.',
      'A student begins with curiosity, guided by an educational workbook and an ergonomic pencil. In university, that curiosity deepens into critical inquiry through authoritative books and focused note-taking. In the professional world, it manifests as decisive strategy upon structured registers. And in the artist’s studio, it blossoms into pure visual expression upon stretched canvas.'
    ]
  },
  qualityCustomer: {
    number: '08',
    badge: 'Customer Sanctuary',
    title: 'Quality & Customer Experience: White-Glove Care',
    subtitle: 'Curated packaging, swift dispatches, and dedicated bibliophilic customer support.',
    paragraphs: [
      'We understand that a book with a bent corner or a damaged paint tube ruins the anticipation of a creative journey. Hence, RK employs specialized custom book packaging with reinforced edge guards and moisture-resistant wrapping.',
      'Our customer support team is comprised of avid readers, former teachers, and art practitioners who can recommend the ideal grammar workbook, advise on fountain pen ink viscosity, or guide you toward the right watercolor paper weight.'
    ]
  },
  commitmentReaders: {
    number: '09',
    badge: 'Our Promise',
    title: 'Our Commitment to Readers, Learners and Creators',
    subtitle: 'A lifelong pledge to keep knowledge alive, tactile, and inspirational.',
    paragraphs: [
      'As digital algorithms continue to reshape the cultural landscape, our commitment to physical books and tangible stationery is firmer than ever. We pledge to maintain independent curation, support diverse literary voices, and champion foundational education in communities worldwide.',
      'Every order placed with RK Books & Stationery is an investment in human craft, mindful slowness, and lasting intellectual depth.'
    ]
  },
  finalCTA: {
    number: '10',
    badge: 'Join the Journey',
    title: 'Step Into the RK World of Literature & Craft',
    subtitle: 'Explore our curated collections or connect with our institutional advisory team today.',
    paragraphs: [
      'Whether you are curating a personal home library, outfitting a corporate boardroom, restocking a school campus, or preparing your next gallery exhibition, RK Books & Stationery is honored to be your trusted partner.'
    ]
  }
};
