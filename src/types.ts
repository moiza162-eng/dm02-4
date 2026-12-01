export type RouteName = 'home' | 'shop' | 'product' | 'about' | 'contact' | 'policies';

export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL';

export type CategoryFilter =
  | 'All'
  | 'Café & Food'
  | 'Transit & Travel'
  | 'Music & Night'
  | 'Icebreakers';

export interface Product {
  id: string;
  number: string;
  slug: string;
  name: string;
  quote: string;
  colourway: string;
  category: Exclude<CategoryFilter, 'All'>;
  price: number;
  image: string;
  description: string;
  featured: boolean;
}

export interface CartItem {
  product: Product;
  size: Size;
  quantity: number;
}
