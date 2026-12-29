export type PetCategory = 'all' | 'dogs' | 'cats' | 'rabbits' | 'snails';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<PetCategory, 'all'>;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
  tags: string[];
  description: string;
  highlights: string[];
  dimensions?: string;
  inStock: boolean;
}

export interface CategoryInfo {
  id: Exclude<PetCategory, 'all'>;
  label: string;
  tagline: string;
  description: string;
  itemCount: number;
  image: string;
  accentBg: string;
  accentText: string;
  pillItems: string[];
}

export interface VideoReview {
  id: string;
  petType: Exclude<PetCategory, 'all'>;
  petName: string;
  ownerName: string;
  handle: string;
  duration: string;
  thumbnail: string;
  title: string;
  quote: string;
  productId: string;
  views: string;
  rating: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface TrustFeature {
  id: string;
  title: string;
  description: string;
  stat: string;
  icon: 'truck' | 'shield' | 'leaf' | 'rotate';
}

export interface BlogPost {
  id: string;
  title: string;
  category: Exclude<PetCategory, 'all'>;
  readTime: string;
  date: string;
  excerpt: string;
  image: string;
}
