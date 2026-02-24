export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  imageHint: string;
  category: string;
  affiliateUrl: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
  imageHint: string;
}

export interface Video {
  id: string;
  title: string;
  thumbnailUrl: string;
  imageHint: string;
  videoUrl: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
}
