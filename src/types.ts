export type CategoryType = 'ALL' | 'FRUITS' | 'LEGUMES' | 'AGRUMES' | 'HERBES';

export interface ProductItem {
  id: string;
  name: string;
  frenchName: string;
  category: 'FRUITS' | 'LEGUMES' | 'AGRUMES' | 'HERBES';
  categoryLabel: string;
  image: string;
  description: string;
  seasonality: string;
  packagingOptions: string[];
  optimalTemp: string;
  origin: string;
  popularDestinations: string[];
  featured?: boolean;
}

export interface ActivityItem {
  id: string;
  title: string;
  icon: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  bgImage: string;
}

export interface SlideItem {
  id: number;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  bgImage: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  country: string;
  rating: number;
  comment: string;
  avatar: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  image: string;
  excerpt: string;
  content: string;
  author: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'conditionnement' | 'champs' | 'export' | 'qualite';
  categoryLabel: string;
  image: string;
  caption: string;
}

export interface QuoteRequestData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  selectedCategory: string;
  selectedProduct: string;
  estimatedQuantity: string;
  unit: 'tonnes' | 'palettes' | 'conteneurs';
  packagingPreference: string;
  incoterm: 'FOB' | 'CIF' | 'DDP' | 'CFR';
  destinationPort: string;
  targetDate: string;
  additionalNotes: string;
}
