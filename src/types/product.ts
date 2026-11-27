export type CategoryId = 
  | 'books'
  | 'educational-materials'
  | 'office-supplies'
  | 'school-products'
  | 'art-supplies';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  heroImage: string;
  accentColor: string;
  subcategories: string[];
  editorialQuote: {
    quote: string;
    author: string;
  };
  stats: {
    productsCount: number;
    brandsCount: number;
    subcategoriesCount: number;
  };
}

export interface BrandInfo {
  id: string;
  slug: string;
  name: string;
  categoryId: CategoryId;
  categoryName: string;
  country: string;
  founded?: string;
  tagline: string;
  description: string;
  bannerImage: string;
  logoImage?: string;
  specialties: string[];
}

export interface BookSpecifications {
  author: string;
  publisher: string;
  language: string;
  edition: string;
  isbn: string;
  binding: 'Hardcover' | 'Paperback' | 'Collector\'s Edition' | 'Leatherbound';
  pages: number;
  publishYear: number;
}

export interface EducationalSpecifications {
  subject: string;
  gradeLevel: string;
  learningPurpose: string;
  includedMaterials: string;
  language: string;
}

export interface OfficeSpecifications {
  material: string;
  dimensions: string;
  packQuantity: string;
  color: string;
  usage: string;
}

export interface SchoolSpecifications {
  ageGroup: string;
  dimensions: string;
  material: string;
  capacity?: string;
  includedItems: string;
}

export interface ArtSpecifications {
  medium: string;
  material: string;
  colorRange: string;
  brushType?: string;
  surfaceCompatibility: string;
}

export type ProductSpecifics = 
  | { type: 'books'; specs: BookSpecifications }
  | { type: 'educational'; specs: EducationalSpecifications }
  | { type: 'office'; specs: OfficeSpecifications }
  | { type: 'school'; specs: SchoolSpecifications }
  | { type: 'art'; specs: ArtSpecifications };

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: CategoryId;
  categoryName: string;
  subcategory: string;
  brandId: string;
  brandName: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  badges: ('Bestseller' | 'New Arrival' | 'Staff Pick' | 'Award Winner' | 'Rare Find' | 'Editor\'s Choice')[];
  images: string[];
  shortDescription: string;
  description: string;
  keyFeatures: string[];
  specifics: ProductSpecifics;
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOption?: string;
}

export interface FilterState {
  searchQuery: string;
  categoryId: CategoryId | 'all';
  subcategory: string | 'all';
  brandId: string | 'all';
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  ratingFilter: number;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
}
