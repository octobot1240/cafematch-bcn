export type Neighborhood = 
  | 'poblenou' 
  | 'eixample' 
  | 'born' 
  | 'gracia' 
  | 'raval' 
  | 'sant_antoni' 
  | 'sarria'
  | 'any';

export type Vibe = 
  | 'serious-coffee' 
  | 'food-first' 
  | 'work-friendly' 
  | 'chill' 
  | 'social';

export type PriceRange = 1 | 2 | 3;

export type Priority = 'coffee' | 'food' | 'space' | 'location';

export interface Dealbreakers {
  vegan?: boolean;
  glutenFree?: boolean;
  dogFriendly?: boolean;
  wifi?: boolean;
  terrace?: boolean;
  sundayOpen?: boolean;
}

export interface QuizAnswers {
  vibe: Vibe | null;
  neighborhood: Neighborhood | null;
  budget: PriceRange | null;
  dealbreakers: Dealbreakers;
  priority: Priority | null;
}

export interface Cafe {
  id: string;
  name: string;
  neighborhood: Neighborhood;
  description_en: string;
  description_es: string;
  highlight_en: string;
  highlight_es: string;
  rating: number;
  price_range: PriceRange;
  tags: string[];
  vibe: Vibe[];
  coffee_quality: number;
  food_quality: number;
  ambiance: number;
  wifi_quality: number;
  has_terrace: boolean;
  dog_friendly: boolean;
  vegan_options: boolean;
  gluten_free: boolean;
  sunday_open: boolean;
  address: string;
  google_maps_url: string;
  website?: string;
  instagram?: string;
  image_url?: string;
  latitude: number;
  longitude: number;
}

export interface ScoredCafe extends Cafe {
  score: number;
  matchReason_en: string;
  matchReason_es: string;
}

export type CategoryType = 'perfect' | 'balanced' | 'hidden';
