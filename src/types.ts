export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  flavorNotes: string[];
  calories: number;
  sugar: string;
  caffeine: string;
  size: string;
  imageUrl: string;
  color: string; // Tailwind bg-class or hex
  accentColor: string; // Secondary border/text accent
  glowColor: string; // Shadow/glow color
  isLimitedEdition?: boolean;
  rating: number;
  buyUrl: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  badge?: string;
  iconType: 'birth' | 'bottle' | 'celebrate' | 'logo' | 'modern';
}

export interface Recipe {
  id: string;
  name: string;
  category: 'mocktail' | 'cocktail' | 'dessert' | 'float';
  description: string;
  image: string;
  ingredients: string[];
  instructions: string[];
  prepTime: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  likes: number;
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: {
    text: string;
    score: Record<string, number>; // Mapping flavor keys to scores
  }[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface Store {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  distance: string;
  lat: number; // For plotting coordinates
  lng: number;
  phone: string;
  hours: string;
  isPartner?: boolean;
  logo: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  avatar: string;
  comment: string;
  rating: number;
  date: string;
}

export interface FlavorNode {
  name: string;
  description: string;
  color: string;
  intensity: number; // 1-10
}
