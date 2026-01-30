
export interface Recipe {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  benefit: string;
  category: 'Snack' | 'Refeição' | 'Sobremesa';
}

export interface Testimonial {
  id: number;
  name: string;
  petName: string;
  content: string;
  avatar: string;
}

export type PetType = 'Cachorro' | 'Gato';
