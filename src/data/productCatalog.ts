import type { Product, CategoryId, FilterState } from '../types/product';
import { BRANDS_DATA } from './brands';
import { CATEGORIES_DATA } from './categories';

// Curated image pools for categories (high-res photography from Unsplash)
const IMAGE_POOLS: Record<CategoryId, string[]> = {
  books: [
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1463320726281-696a485928c7?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1532012164546-f432f2e3edd4?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1476275466078-4007374efbbe?q=80&w=800&auto=format&fit=crop',
  ],
  'educational-materials': [
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=800&auto=format&fit=crop',
  ],
  'office-supplies': [
    'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1544717302-de2939b7ef71?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1569683795645-b62e50fbf103?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
  ],
  'school-products': [
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1546938576-6e6a64f317cc?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1544717302-de2939b7ef71?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?q=80&w=800&auto=format&fit=crop',
  ],
  'art-supplies': [
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1544717302-de2939b7ef71?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?q=80&w=800&auto=format&fit=crop',
  ],
};

// Procedural catalog generator to produce 50 realistic products per brand (100 brands * 50 = 5,000 products)
function generateProducts(): Product[] {
  const products: Product[] = [];

  const authors = [
    'A. C. Grayling', 'Yuval Noah Harari', 'Clarissa Pinkola EstÃ©s', 'Viktor E. Frankl',
    'Kazuo Ishiguro', 'Tara Westover', 'Daniel Kahneman', 'Chimamanda Ngozi Adichie',
    'C. S. Lewis', 'Oliver Sacks', 'Jhumpa Lahiri', 'Amartya Sen', 'Robert Macfarlane',
    'Ursula K. Le Guin', 'Stephen Hawking', 'Jane Goodall', 'Walter Isaacson', 'Gabriel GarcÃ­a MÃ¡rquez'
  ];

  const bookTitlesModifiers = [
    'Chronicles of Wisdom', 'Principles of Modern Thought', 'The Illustrated Compendium',
    'Foundations & Advanced Theories', 'Mastery & Methods', 'The Architectural Mind',
    'Perspectives on Civilization', 'The Essential Companion', 'A Comprehensive Treatise',
    'Anthology of Modern Voices', 'The Definitive Critical Edition', 'Inquiries into Nature and Reason',
    'The Craft of Eloquence', 'Selected Letters and Reflections', 'A Short History of Ideas',
    'The Golden Treasury of Classical Texts', 'The Anatomy of Innovation', 'Dialogues on Meaning and Truth'
  ];

  const officeTitles = [
    'Executive Hardcover Dot-Grid Journal', 'Ceramic Rollerball Luxury Pen', 'Brass Desk Valet & Pen Cradle',
    'Archival Expanding Document Portfolio', 'Precision Rotary Paper Trimmer', 'Heavy-Duty Steel Two-Hole Punch',
    'Solid Oak Desk Organizer Tray', 'Fluorescent Pastel Chisel Highlighters Set', 'Acid-Free Archival Ledger Register',
    'Brushed Matte Metal Ballpoint Pen', 'Refillable Wirebound Professional Pad', 'Multi-Compartment Mesh File Sorter',
    'Ergonomic Gel Palm Mouse Companion', 'Premium Bond Watermarked 100gsm Paper', 'Self-Adhesive Color Flag Index Notes'
  ];

  const eduTitles = [
    'Comprehensive Conceptual Study Guide', 'Advanced Problem-Solving Practice Papers', 'Curriculum Master Workbook Series',
    'Ten-Year Topic-Wise Solved Question Bank', 'Interactive STEM Discovery Laboratory Kit', 'Laminated Double-Sided Physical World Wall Chart',
    'Rapid Revision Conceptual Flash Card Deck', 'Comprehensive School & Student Reference Atlas', 'Complete Laboratory Experiment Manual',
    'Digital Concept Companion & Interactive Module', 'Foundational Mathematics Skill Builder', 'Scientific Reasoning & Formula Master Guide'
  ];

  const schoolTitles = [
    'Ergonomic Multi-Tier Campus Backpack', 'Insulated Double-Wall Stainless Steel Lunch Bento', 'BPA-Free Leakproof School Sipper Flask',
    'Dual-Compartment Metal Magnetic Pencil Case', 'Mathematical Precision Geometry Compass Box', 'Deluxe Student School Stationery Kit',
    'Ozone-Treated Ruled Student Notebook 6-Pack', 'Vibrant School Project & Crafting Bundle', 'Triangular Grip Smooth Ballpoint Pens Set',
    'Shatter-Resistant Student Measurement Scale', 'Reflective Safety Student Shoulder Satchel', 'Compact Vacuum-Sealed Snack Carrier'
  ];

  const artTitles = [
    'Heavy Body Professional Acrylic Color Set', 'Master Artists Watercolor Half-Pan Palette', 'Traditional Cold-Pressed Linseed Oil Paint Tube',
    'Cylinder-Moulded 300gsm Cotton Watercolor Pad', 'Soft-Core Artist Colored Pencils Collector Box', 'Pure Kolinsky Sable Watercolor Wash Brush',
    'Archival Acid-Free Hardbound Sketchbook', 'Pigment Fineliner Micro-Nibs Drawing Set', 'Double-Ended Graphic Illustrator Markers Pack',
    'Air-Hardening Premium Modeling Studio Clay', 'Traditional Wooden Studio Tabletop Easel', 'Professional Calligraphy Nibs & Walnut Ink Set'
  ];

  let globalIndex = 0;

  for (const brand of BRANDS_DATA) {
    const categoryInfo = CATEGORIES_DATA[brand.categoryId];
    const subcategories = categoryInfo.subcategories;
    const imagePool = IMAGE_POOLS[brand.categoryId];

    for (let i = 0; i < 50; i++) {
      globalIndex++;
      const prodId = `rk-${brand.id}-${String(i + 1).padStart(3, '0')}`;
      const subcategory = subcategories[i % subcategories.length];
      const imageIndex = (i + brand.name.length) % imagePool.length;
      const primaryImage = imagePool[imageIndex];
      const secondaryImage = imagePool[(imageIndex + 1) % imagePool.length];
      const tertiaryImage = imagePool[(imageIndex + 2) % imagePool.length];

      let name = '';
      let specifics: any;
      let price = 299;
      let shortDescription = '';
      let description = '';
      let keyFeatures: string[] = [];

      if (brand.categoryId === 'books') {
        const titleBase = bookTitlesModifiers[(i + brand.name.length) % bookTitlesModifiers.length];
        const author = authors[(i * 3 + brand.name.length) % authors.length];
        name = `${brand.name}: ${titleBase} (Vol. ${((i % 7) + 1)})`;
        price = 399 + (i * 27) % 1800;
        shortDescription = `A masterwork of intellectual depth and literary craft by ${author}, curated and published under the distinguished banner of ${brand.name}.`;
        description = `This acclaimed edition of "${name}" reflects the highest standards of international publishing. Meticulously typeset with archival-grade paper and bound for longevity, this volume provides readers, academics, and collectors with profound insights, critical commentary, and lucid prose. Whether for rigorous scholarly investigation or contemplative personal enrichment, it stands as an enduring addition to any distinguished library.`;
        keyFeatures = [
          `Authored by award-winning thinker ${author}`,
          `Published by ${brand.name} in high-longevity archival edition`,
          `Includes comprehensive introductory essays and explanatory footnotes`,
          `High-opacity natural cream pages to minimize reading fatigue`,
          `Smyth-sewn spine for completely flat opening on study desks`
        ];
        specifics = {
          type: 'books',
          specs: {
            author,
            publisher: brand.name,
            language: 'English',
            edition: `${(i % 5) + 1}th Revised International Edition`,
            isbn: `978-0-${String(1000000 + i * 47).slice(0, 4)}-${String(20000 + i * 13).slice(0, 5)}-${i % 9}`,
            binding: i % 4 === 0 ? 'Hardcover' : i % 7 === 0 ? 'Collector\'s Edition' : 'Paperback',
            pages: 280 + ((i * 17) % 650),
            publishYear: 2020 + (i % 6),
          }
        };
      } else if (brand.categoryId === 'educational-materials') {
        const titleBase = eduTitles[(i + brand.name.length) % eduTitles.length];
        name = `${brand.name} ${titleBase} - Grade ${(i % 12) + 1}`;
        price = 249 + (i * 19) % 1200;
        shortDescription = `Comprehensive curriculum-aligned educational resource designed by academic pedagogues at ${brand.name} for concept mastery.`;
        description = `Developed in close collaboration with premier educators and institutional researchers, this ${titleBase} bridges foundational concepts and advanced problem-solving. It integrates step-by-step diagnostic assessments, structured self-evaluation rubrics, and high-clarity visual diagrams to ensure academic confidence and measurable intellectual progress.`;
        keyFeatures = [
          `Aligned with current national and international examination standards`,
          `Features step-by-step solved walkthroughs and diagnostic practice units`,
          `High-durability laminated finish resistant to daily classroom use`,
          `Complimentary QR codes linking to digital conceptual animations`,
          `Designed specifically for Grade ${(i % 12) + 1} students and educators`
        ];
        specifics = {
          type: 'educational',
          specs: {
            subject: ['Mathematics', 'Physics', 'World History', 'English Literature', 'Chemistry', 'Biology', 'Social Sciences', 'Computer Science'][i % 8],
            gradeLevel: `Grade ${(i % 12) + 1} (Ages ${(i % 12) + 6}-${(i % 12) + 7})`,
            learningPurpose: 'Curriculum Mastery, Olympiad Training & Board Preparation',
            includedMaterials: 'Printed Student Volume, Quick Revision Mind-Map & Assessment Key',
            language: 'English',
          }
        };
      } else if (brand.categoryId === 'office-supplies') {
        const titleBase = officeTitles[(i + brand.name.length) % officeTitles.length];
        name = `${brand.name} ${titleBase}`;
        price = 199 + (i * 35) % 2500;
        shortDescription = `Precision-engineered office instrument crafted by ${brand.name} for modern corporate sanctuaries and executive workspaces.`;
        description = `Designed for professionals who demand timeless aesthetics and uncompromising utility, this ${titleBase} brings harmony and focus to the daily desk ritual. Constructed from premium materials with an understated editorial finish, it seamlessly integrates into executive suites, creative studios, and home offices.`;
        keyFeatures = [
          `Precision manufactured to strict ${brand.country} industrial standards`,
          `Ergonomic weighting engineered for long hours of comfortable desk productivity`,
          `Tactile finish that resists fingerprints, scratches, and desktop wear`,
          `Minimalist aesthetic celebrating clean lines and understated sophistication`,
          `Eco-conscious packaging crafted from recycled post-consumer pulp`
        ];
        specifics = {
          type: 'office',
          specs: {
            material: ['Brushed Stainless Steel & Anodized Aluminum', 'Archival 100gsm Unbleached Paper & Faux Leather', 'Matte Polymer with Solid Brass Accents', 'Natural Solid Teak & Powder-Coated Metal'][i % 4],
            dimensions: ['A5 (148 x 210 mm)', 'A4 (210 x 297 mm)', 'Desk Compact (120 x 85 x 45 mm)', 'Standard Executive (300 x 220 x 50 mm)'][i % 4],
            packQuantity: ['Single Unit', 'Pack of 3', 'Pack of 5', 'Executive Set of 10'][i % 4],
            color: ['Midnight Ink', 'Forest Green', 'Matte Brass', 'Graphite Charcoal', 'Classic Ivory'][i % 5],
            usage: 'Executive Desks, Corporate Archiving, Boardrooms & Daily Planning',
          }
        };
      } else if (brand.categoryId === 'school-products') {
        const titleBase = schoolTitles[(i + brand.name.length) % schoolTitles.length];
        name = `${brand.name} ${titleBase}`;
        price = 280 + (i * 29) % 2100;
        shortDescription = `Durable, ergonomically calibrated student essential by ${brand.name}, engineered for safety, functionality, and daily campus comfort.`;
        description = `Built to withstand the energetic rhythm of school life, this ${titleBase} combines playful design with rigorous safety engineering. Crafted exclusively from food-grade, non-toxic, and reinforced materials, it empowers students with the confidence to learn, explore, and create without compromise.`;
        keyFeatures = [
          `100% BPA-Free, non-toxic, and lab-tested child-safe materials`,
          `Reinforced stress points and shock-absorbing structural protection`,
          `Ergonomically contoured to support healthy posture during campus commutes`,
          `Vibrant colorways that resist fading and easily wipe clean`,
          `Backed by ${brand.name}'s comprehensive school gear durability guarantee`
        ];
        specifics = {
          type: 'school',
          specs: {
            ageGroup: ['Elementary (Ages 5-8)', 'Middle School (Ages 9-12)', 'High School & Campus (Ages 13-18)', 'Universal Student (Ages 6-16)'][i % 4],
            dimensions: ['32 x 24 x 12 cm', '42 x 30 x 18 cm', '21 x 9 x 5 cm', '750 ml Capacity'][i % 4],
            material: ['Weatherproof 600D Ripstop Polyester', '18/8 Food-Grade Stainless Steel', 'Shatter-Resistant BPA-Free Tritan', 'Zinc Alloy Metal & Flexible Polymer'][i % 4],
            capacity: i % 3 === 0 ? '24 Litres' : i % 3 === 1 ? '750 ml' : 'Multi-tier compartments',
            includedItems: 'Primary Unit with Protective Sleeve and Name Tag Badge',
          }
        };
      } else {
        // Art Supplies
        const titleBase = artTitles[(i + brand.name.length) % artTitles.length];
        name = `${brand.name} ${titleBase}`;
        price = 450 + (i * 48) % 3600;
        shortDescription = `Master-grade fine art supply from ${brand.name}, featuring unadulterated pigments, exceptional lightfastness, and studio reliability.`;
        description = `Created for discerning fine artists, illustrators, and printmakers, this ${titleBase} offers sublime pigment concentration, luminous color mixing, and unparalleled permanence. Whether layered on cold-pressed cotton paper, raw linen canvas, or drafting film, it responds with sensitivity to every nuance of your hand.`;
        keyFeatures = [
          `Formulated with single pure pigments for maximum tinting brilliance`,
          `ASTM D-4236 certified non-toxic and archival museum permanence`,
          `Supple flow consistency with remarkable edge definition and tooth adhesion`,
          `Manufactured according to traditional ${brand.country} artist color standards`,
          `Indispensable studio companion for professional painters and illustrators`
        ];
        specifics = {
          type: 'art',
          specs: {
            medium: ['Professional Acrylic', 'Fine Watercolors', 'Traditional Oil Color', 'Graphite & Charcoal', 'India Ink & Fluid Pigments'][i % 5],
            material: ['Single Pigment in Pure Acrylic Emulsion', 'Cylinder-Moulded 100% Cotton Rag', 'Natural Kolinsky & Synthetic Sable Filament', 'Kiln-Dried Hardwood & Brass Hardware'][i % 4],
            colorRange: ['Set of 12 Curated Master Pigments', 'Set of 24 Studio Palette Tones', 'Monochrome Grayscale Spectrum', 'Single 60ml High-Pigment Tube'][i % 4],
            brushType: i % 2 === 0 ? 'Round Wash & Detail Mop' : 'Flat Bright & Filbert',
            surfaceCompatibility: 'Watercolor Paper, Stretched Linen Canvas, Wood Panels & Mixed Media',
          }
        };
      }

      const discount = (i * 7) % 25;
      const originalPrice = discount > 5 ? Math.round(price / (1 - discount / 100)) : undefined;
      const rating = Number((4.2 + ((i * 13) % 8) / 10).toFixed(1));
      const reviewCount = 18 + ((i * 31) % 480);
      const inStock = i % 19 !== 0;
      const stockCount = inStock ? 12 + ((i * 7) % 85) : 0;

      const badges: ('Bestseller' | 'New Arrival' | 'Staff Pick' | 'Award Winner' | 'Rare Find' | 'Editor\'s Choice')[] = [];
      if (i % 6 === 0) badges.push('Bestseller');
      if (i % 9 === 0) badges.push('New Arrival');
      if (i % 11 === 0) badges.push('Staff Pick');
      if (i % 14 === 0) badges.push('Award Winner');
      if (i % 17 === 0) badges.push('Editor\'s Choice');

      products.push({
        id: prodId,
        slug: prodId,
        name,
        categoryId: brand.categoryId,
        categoryName: brand.categoryName,
        subcategory,
        brandId: brand.id,
        brandName: brand.name,
        price,
        originalPrice,
        discountPercentage: discount > 5 ? discount : undefined,
        rating,
        reviewCount,
        inStock,
        stockCount,
        badges,
        images: [primaryImage, secondaryImage, tertiaryImage],
        shortDescription,
        description,
        keyFeatures,
        specifics,
        tags: [brand.name, brand.categoryName, subcategory, ...(badges.map(b => b.toLowerCase()))],
      });
    }
  }

  return products;
}

// Singleton cache for the 5,000 products
let _allProductsCache: Product[] | null = null;

export function getAllProducts(): Product[] {
  if (!_allProductsCache) {
    _allProductsCache = generateProducts();
  }
  return _allProductsCache;
}

export function getProductById(id: string): Product | undefined {
  const all = getAllProducts();
  return all.find(p => p.id === id || p.slug === id);
}

export function getProductsByCategory(categoryId: CategoryId): Product[] {
  const all = getAllProducts();
  return all.filter(p => p.categoryId === categoryId);
}

export function getProductsByBrand(brandId: string): Product[] {
  const all = getAllProducts();
  return all.filter(p => p.brandId === brandId);
}

export function getFeaturedProducts(count: number = 12): Product[] {
  const all = getAllProducts();
  // Filter products with badges or high rating
  return all.filter(p => p.badges.length > 0 && p.rating >= 4.7).slice(0, count);
}

export function getBestsellers(count: number = 12): Product[] {
  const all = getAllProducts();
  return all.filter(p => p.badges.includes('Bestseller')).slice(0, count);
}

export function getRelatedProducts(product: Product, limit: number = 4): Product[] {
  const all = getAllProducts();
  return all
    .filter(p => p.id !== product.id && (p.categoryId === product.categoryId || p.brandId === product.brandId))
    .slice(0, limit);
}

export function searchProducts(query: string, limit: number = 10): Product[] {
  if (!query || query.trim().length === 0) return [];
  const q = query.toLowerCase().trim();
  const all = getAllProducts();
  return all
    .filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.brandName.toLowerCase().includes(q) ||
      p.subcategory.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q))
    )
    .slice(0, limit);
}

export function filterAndSortProducts(
  products: Product[],
  filterState: Partial<FilterState>
): Product[] {
  let result = [...products];

  if (filterState.searchQuery && filterState.searchQuery.trim().length > 0) {
    const q = filterState.searchQuery.toLowerCase().trim();
    result = result.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.brandName.toLowerCase().includes(q) ||
      p.subcategory.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q)
    );
  }

  if (filterState.categoryId && filterState.categoryId !== 'all') {
    result = result.filter(p => p.categoryId === filterState.categoryId);
  }

  if (filterState.subcategory && filterState.subcategory !== 'all') {
    result = result.filter(p => p.subcategory === filterState.subcategory);
  }

  if (filterState.brandId && filterState.brandId !== 'all') {
    result = result.filter(p => p.brandId === filterState.brandId);
  }

  if (filterState.minPrice !== undefined) {
    result = result.filter(p => p.price >= (filterState.minPrice ?? 0));
  }

  if (filterState.maxPrice !== undefined && filterState.maxPrice > 0) {
    result = result.filter(p => p.price <= (filterState.maxPrice ?? 999999));
  }

  if (filterState.inStockOnly) {
    result = result.filter(p => p.inStock);
  }

  if (filterState.ratingFilter && filterState.ratingFilter > 0) {
    result = result.filter(p => p.rating >= (filterState.ratingFilter ?? 0));
  }

  // Sorting
  switch (filterState.sortBy) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      result.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      result.sort((a, b) => b.id.localeCompare(a.id));
      break;
    case 'featured':
    default:
      // Sort by rating and bestseller badge
      result.sort((a, b) => (b.badges.length * 10 + b.rating) - (a.badges.length * 10 + a.rating));
      break;
  }

  return result;
}
