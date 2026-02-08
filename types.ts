
export type Category = 'branding' | 'website' | 'seo' | 'social' | 'merchandise';

export interface Service {
  id: string;
  name: string;
  description: string;
  fullDescription: string;
  price: string;
  priceValue?: number;
  category: Category;
  includes: string[];
  useCases: string[];
  image: string;
}

export interface CartItem {
  serviceId: string;
  quantity: number;
}

export interface Submission {
  id: string;
  timestamp: string;
  items: (CartItem & { service: Service })[];
  status: 'pending' | 'reviewing' | 'contacted';
  totalEstimate?: string;
}
