export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviewsCount: number;
  description: string;
  longDescription: string;
  category: 'Teddy Bears' | 'Animal Plushies' | 'Fantasy Plushies' | 'Baby Plushies' | 'Limited Edition';
  image: string;
  isBestSeller: boolean;
  isNewArrival: boolean;
  tags: string[];
  dimensions: string;
  materials: string;
  careInstructions: string;
  ageRecommendation: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerReview {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
  avatar: string;
  productName?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Orders' | 'Shipping' | 'Materials' | 'Gifting' | 'General';
}

export interface GiftRecipient {
  id: string;
  name: string;
  description: string;
  emoji: string;
  tags: string[];
}
