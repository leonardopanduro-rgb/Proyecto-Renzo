export type Category = 'Finanzas' | 'Negocios' | 'Estudios' | 'Productividad';

export const CATEGORIES: Category[] = ['Finanzas', 'Negocios', 'Estudios', 'Productividad'];

export interface Template {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  category: Category;
  image: string;
  file: string;
  downloads: number;
  featured: boolean;
  features: string[];
}
